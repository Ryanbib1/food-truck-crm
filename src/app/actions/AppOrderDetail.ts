'use server'

// ===== Enums =====
/** 订单状态：待处理(TODO) | 制作中(IN_PROGRESS) | 已完成(DONE) | 已取消(CANCELLED) */
export type OrderStatus = 'TODO' | 'IN_PROGRESS' | 'DONE' | 'CANCELLED'

/** 支付偏好：现金(CASH) | 信用卡(CREDIT_CARD) | Zelle(ZELLE) */
export type PaymentMethod = 'CASH' | 'CREDIT_CARD' | 'ZELLE'

/** 菜单项分类：基础(BASE) | 配料(TOPPING) */
export type MenuItemCategory = 'BASE' | 'TOPPING'

// ===== Data Structures =====
export interface OrderDetailItem {
  item_id: string               // data-from: sale_order_item-id
  item_category: MenuItemCategory // data-from: sale_order_item-category
  item_name: string             // data-from: sale_order_item-itemName
  item_unit_price: number       // data-from: sale_order_item-unitPrice
  item_quantity: number         // data-from: sale_order_item-quantity
  item_line_total: number       // data-from: sale_order_item-lineTotalPrice
  item_is_reward_free: boolean  // data-from: sale_order_item-isRewardFree
  item_sort_order: number       // data-from: sale_order_item-sortOrder
}

export interface OrderDetailCustomerSnapshot {
  name?: string                 // data-from: sale_order-customerSnapshot.name
  phone?: string                // data-from: sale_order-customerSnapshot.phone
  dietaryNotesText?: string | null // data-from: sale_order-customerSnapshot.dietaryNotesText
  dietaryTags?: string[]        // data-from: sale_order-customerSnapshot.dietaryTags
  paymentPreference?: PaymentMethod | null // data-from: sale_order-customerSnapshot.paymentPreference
}

export interface OrderDetailData {
  order_id: string              // data-from: sale_order-id
  order_number: string          // data-from: sale_order-orderNumber
  order_status: OrderStatus     // data-from: sale_order-status
  order_payment_method: PaymentMethod // data-from: sale_order-paymentMethod
  order_subtotal_price: number  // data-from: sale_order-subtotalPrice
  order_reward_discount: number // data-from: sale_order-rewardDiscountPrice
  order_total_price: number     // data-from: sale_order-totalPrice
  order_reward_applied: boolean // data-from: sale_order-rewardApplied
  order_loyalty_earned: number  // data-from: sale_order-loyaltyPointsEarned
  order_loyalty_redeemed: number// data-from: sale_order-loyaltyPointsRedeemed
  order_created_at: string      // data-from: sale_order-createdAt
  order_completed_at: string | null // data-from: sale_order-completedAt
  
  customer_snapshot: OrderDetailCustomerSnapshot | null // data-from: sale_order-customerSnapshot
  customer_current_points: number | null // data-from: customer-loyaltyPoints
  
  items: OrderDetailItem[]      // data-from: sale_order_item
}

// ===== Input / Output =====
export interface GetOrderDetailInput {
  order_id: string
}
export interface GetOrderDetailOutput {
  order: OrderDetailData
}

export interface AdvanceOrderStatusInput {
  order_id: string
}
export interface AdvanceOrderStatusOutput {
  order: OrderDetailData
}

// ===== Imports =====
import prisma from '@/tools/prisma'
import {
  requireRole,
  withResult,
  UserRole
} from '@/app/action_utils'

interface WeatherContextPayload {
  gps_lat?: number | null
  gps_long?: number | null
  temp_f?: number | null
  weather_condition?: string | null
}

interface FeedbackExtractionPayload {
  sentiment_score: number
  actionable_need: string
}

const DEFAULT_WEATHER_CONTEXT: Required<WeatherContextPayload> = {
  gps_lat: 34.052235,
  gps_long: -118.243683,
  temp_f: 72,
  weather_condition: 'Clear'
}

const clampSentimentScore = (value: number): number => {
  if (!Number.isFinite(value)) return 3
  return Math.max(1, Math.min(5, Math.round(value)))
}

const normalizeActionableNeed = (value: unknown): string => {
  const text = typeof value === 'string' ? value.trim() : ''
  return text.length > 0 ? text.slice(0, 255) : 'No actionable need identified'
}

const normalizeWeatherPayload = (payload: WeatherContextPayload | null | undefined): Required<WeatherContextPayload> => ({
  gps_lat: typeof payload?.gps_lat === 'number' ? payload.gps_lat : DEFAULT_WEATHER_CONTEXT.gps_lat,
  gps_long: typeof payload?.gps_long === 'number' ? payload.gps_long : DEFAULT_WEATHER_CONTEXT.gps_long,
  temp_f: typeof payload?.temp_f === 'number' ? payload.temp_f : DEFAULT_WEATHER_CONTEXT.temp_f,
  weather_condition: payload?.weather_condition?.trim() ? payload.weather_condition.trim().slice(0, 120) : DEFAULT_WEATHER_CONTEXT.weather_condition
})

const inferFeedbackExtraction = (smsBody: string): FeedbackExtractionPayload => {
  const body = smsBody.trim().toLowerCase()
  const negativeSignals = ['bad', 'cold', 'slow', 'late', 'wrong', 'missing', 'hate', 'awful']
  const positiveSignals = ['love', 'great', 'amazing', 'perfect', 'thanks', 'good', 'tasty']
  const preferencePatterns = [
    /more ([a-z\s-]+)/i,
    /less ([a-z\s-]+)/i,
    /extra ([a-z\s-]+)/i,
    /want(?:s|ed)? ([a-z\s-]+)/i,
    /please add ([a-z\s-]+)/i,
    /without ([a-z\s-]+)/i
  ]

  let score = 3
  if (negativeSignals.some(signal => body.includes(signal))) score = 2
  if (positiveSignals.some(signal => body.includes(signal))) score = 4
  if (positiveSignals.some(signal => body.includes(signal)) && negativeSignals.some(signal => body.includes(signal))) score = 3

  const matchedPreference = preferencePatterns
    .map(pattern => body.match(pattern)?.[1]?.trim())
    .find(Boolean)

  const actionable_need = normalizeActionableNeed(
    matchedPreference
      ? `${body.includes('without') ? 'prefers without' : body.includes('less') ? 'wants less' : body.includes('more') || body.includes('extra') ? 'wants more' : 'wants'} ${matchedPreference}`
      : body.length > 0
        ? body.slice(0, 255)
        : 'No actionable need identified'
  )

  return {
    sentiment_score: clampSentimentScore(score),
    actionable_need
  }
}

export const extractSmsFeedbackWithLLM = async (smsBody: string): Promise<FeedbackExtractionPayload> => {
  const apiKey = process.env.OPENAI_API_KEY
  const fallback = inferFeedbackExtraction(smsBody)

  if (!apiKey) {
    return fallback
  }

  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: 'You extract customer SMS feedback. Return strict JSON with keys sentiment_score (integer 1-5) and actionable_need (string). actionable_need must be concise and ETL-friendly.'
          },
          {
            role: 'user',
            content: smsBody
          }
        ]
      })
    })

    if (!response.ok) {
      return fallback
    }

    const payload = await response.json()
    const content = payload?.choices?.[0]?.message?.content
    if (typeof content !== 'string') {
      return fallback
    }

    const parsed = JSON.parse(content) as Partial<FeedbackExtractionPayload>
    return {
      sentiment_score: clampSentimentScore(Number(parsed.sentiment_score)),
      actionable_need: normalizeActionableNeed(parsed.actionable_need)
    }
  } catch {
    return fallback
  }
}

export const fetchWeatherContextForOrder = async (): Promise<Required<WeatherContextPayload>> => {
  const apiKey = process.env.OPENWEATHER_API_KEY
  const lat = Number(process.env.DEFAULT_TRUCK_GPS_LAT ?? DEFAULT_WEATHER_CONTEXT.gps_lat)
  const lon = Number(process.env.DEFAULT_TRUCK_GPS_LONG ?? DEFAULT_WEATHER_CONTEXT.gps_long)

  if (!apiKey) {
    return DEFAULT_WEATHER_CONTEXT
  }

  try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=imperial`)
    if (!response.ok) {
      return DEFAULT_WEATHER_CONTEXT
    }

    const payload = await response.json()
    return normalizeWeatherPayload({
      gps_lat: lat,
      gps_long: lon,
      temp_f: typeof payload?.main?.temp === 'number' ? payload.main.temp : DEFAULT_WEATHER_CONTEXT.temp_f,
      weather_condition: typeof payload?.weather?.[0]?.main === 'string' ? payload.weather[0].main : DEFAULT_WEATHER_CONTEXT.weather_condition
    })
  } catch {
    return DEFAULT_WEATHER_CONTEXT
  }
}

export const enqueueLocationContextIngestion = async (orderId: string): Promise<void> => {
  try {
    const weather = await fetchWeatherContextForOrder()
    await prisma.location_context.create({
      data: {
        orderId,
        gpsLat: weather.gps_lat,
        gpsLong: weather.gps_long,
        tempF: weather.temp_f,
        weatherCondition: weather.weather_condition
      }
    })
  } catch (error) {
    console.error('Location context ingestion failed', error)
  }
}

// ===== Internal Helpers =====

/** Map raw DB customer snapshot json structure safely */
interface RawCustomerSnapshot {
  name?: string
  phone?: string
  dietaryNotesText?: string | null
  dietaryTags?: string[]
  paymentPreference?: PaymentMethod | null
  loyaltyPointsBefore?: number
}

const mapOrderToDTO = (dbOrder: any): OrderDetailData => {
  const snapshot = dbOrder.customerSnapshot as RawCustomerSnapshot | null

  return {
    order_id: dbOrder.id,
    order_number: dbOrder.orderNumber,
    order_status: dbOrder.status as OrderStatus,
    order_payment_method: dbOrder.paymentMethod as PaymentMethod,
    order_subtotal_price: dbOrder.subtotalPrice.toNumber(),
    order_reward_discount: dbOrder.rewardDiscountPrice.toNumber(),
    order_total_price: dbOrder.totalPrice.toNumber(),
    order_reward_applied: dbOrder.rewardApplied,
    order_loyalty_earned: dbOrder.loyaltyPointsEarned,
    order_loyalty_redeemed: dbOrder.loyaltyPointsRedeemed,
    order_created_at: dbOrder.createdAt.toISOString(),
    order_completed_at: dbOrder.completedAt ? dbOrder.completedAt.toISOString() : null,
    
    customer_snapshot: snapshot ? {
      name: snapshot?.name,
      phone: snapshot?.phone,
      dietaryNotesText: snapshot?.dietaryNotesText ?? null,
      dietaryTags: snapshot?.dietaryTags ?? [],
      paymentPreference: snapshot?.paymentPreference ?? null
    } : null,
    
    customer_current_points: dbOrder.customer?.loyaltyPoints ?? null,
    
    items: dbOrder.items.map((item: any) => ({
      item_id: item.id,
      item_category: item.category as MenuItemCategory,
      item_name: item.itemName,
      item_unit_price: item.unitPrice.toNumber(),
      item_quantity: item.quantity,
      item_line_total: item.lineTotalPrice.toNumber(),
      item_is_reward_free: item.isRewardFree,
      item_sort_order: item.sortOrder
    }))
  }
}

// ===== Actions =====

/**
 * Fetch detailed order information for the POS Order Detail view
 */
export const getOrderDetail = requireRole([UserRole.STAFF])(
  withResult(async (input: GetOrderDetailInput): Promise<GetOrderDetailOutput> => {
    const dbOrder = await prisma.sale_order.findUnique({
      where: { id: input.order_id },
      include: {
        customer: true, // Included to get the latest live loyalty points
        items: {
          orderBy: { sortOrder: 'asc' }
        }
      }
    })

    if (!dbOrder) {
      throw new Error('Order not found.')
    }

    return {
      order: mapOrderToDTO(dbOrder)
    }
  })
)

/**
 * Advance the order status (TODO -> IN_PROGRESS -> DONE)
 * Includes complex domain logic for DONE state (loyalty points ledger, visits, etc.)
 */
export const advanceOrderStatus = requireRole([UserRole.STAFF])(
  withResult(async (input: AdvanceOrderStatusInput): Promise<AdvanceOrderStatusOutput> => {
    // 1. Initial verification fetch outside transaction to determine intention
    const initialOrder = await prisma.sale_order.findUnique({
      where: { id: input.order_id }
    })

    if (!initialOrder) {
      throw new Error('Order not found.')
    }

    if (initialOrder.status === 'DONE' || initialOrder.status === 'CANCELLED') {
      throw new Error('Order has already reached a final state and cannot be advanced.')
    }

    // 2. Simple Transition: TODO -> IN_PROGRESS
    if (initialOrder.status === 'TODO') {
      const updatedDbOrder = await prisma.sale_order.update({
        where: { id: input.order_id },
        data: { status: 'IN_PROGRESS' },
        include: {
          customer: true,
          items: { orderBy: { sortOrder: 'asc' } }
        }
      })
      return { order: mapOrderToDTO(updatedDbOrder) }
    }

    // 3. Complex Transition: IN_PROGRESS -> DONE (Requires Transaction)
    if (initialOrder.status === 'IN_PROGRESS') {
      const updatedDbOrder = await prisma.$transaction(async (tx) => {
        // Lock and re-fetch order state inside transaction
        const txOrder = await tx.sale_order.findUnique({
          where: { id: input.order_id },
          include: { 
            customer: true,
            items: { orderBy: { sortOrder: 'asc' } } 
          }
        })

        if (!txOrder || txOrder.status !== 'IN_PROGRESS') {
          throw new Error('Order state changed. Please refresh and try again.')
        }

        // Fetch active loyalty programme
        const activeProgramme = await tx.loyalty_programme.findFirst({
          where: { isActive: true }
        })

        const pointsEarned = activeProgramme ? activeProgramme.pointsPerCompletedOrder : 0
        const now = new Date()

        // Update the order itself
        const advancedOrder = await tx.sale_order.update({
          where: { id: input.order_id },
          data: {
            status: 'DONE',
            completedAt: now,
            loyaltyPointsEarned: pointsEarned
          },
          include: {
            customer: true,
            items: { orderBy: { sortOrder: 'asc' } }
          }
        })

        // Handle customer loyalty updates if linked
        if (txOrder.customerId && txOrder.customer) {
          let currentBalance = txOrder.customer.loyaltyPoints

          // 3a. Process Reward Redemption if applied
          if (txOrder.rewardApplied) {
            if (currentBalance < txOrder.loyaltyPointsRedeemed) {
              throw new Error('Insufficient customer loyalty points for reward redemption.')
            }
            currentBalance -= txOrder.loyaltyPointsRedeemed
            await tx.loyalty_ledger.create({
              data: {
                customerId: txOrder.customerId,
                orderId: txOrder.id,
                changePoints: -txOrder.loyaltyPointsRedeemed,
                balanceAfter: currentBalance,
                reasonCode: 'REWARD_REDEEM',
                reasonDetail: 'Points deducted for applied order reward'
              }
            })
          }

          // 3b. Process Points Earned from completion
          currentBalance += pointsEarned
          await tx.loyalty_ledger.create({
            data: {
              customerId: txOrder.customerId,
              orderId: txOrder.id,
              changePoints: pointsEarned,
              balanceAfter: currentBalance,
              reasonCode: 'ORDER_EARN',
              reasonDetail: 'Points earned for completing order'
            }
          })

          // 3c. Update Customer Profile
          const updatedCustomer = await tx.customer.update({
            where: { id: txOrder.customerId },
            data: {
              loyaltyPoints: currentBalance,
              visitCount: { increment: 1 },
              lastVisitAt: now
            }
          })

          // Attach updated customer back to advancedOrder for correct DTO mapping response
          advancedOrder.customer = updatedCustomer
        }

        return advancedOrder
      })

      void enqueueLocationContextIngestion(updatedDbOrder.id)

      return { order: mapOrderToDTO(updatedDbOrder) }
    }

    throw new Error('Unexpected order status transition.')
  })
)