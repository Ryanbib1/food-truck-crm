'use client'

import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AppCustomerList, AppCustomerDetail } from '@/app/route-params'
import { getAppCustomerList } from '@/app/actions/AppCustomerList'
import type { 
  CustomerListItem, 
  PaymentMethod
} from '@/app/types/AppCustomerList'
import { toast } from 'sonner'

// Inner Constants
const PAYMENT_METHOD_ICONS: Record<PaymentMethod, string> = {
  CASH: '💵',
  CREDIT_CARD: '💳',
  ZELLE: '📱'
}

const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  CASH: 'Cash',
  CREDIT_CARD: 'Card',
  ZELLE: 'Zelle'
}

const QUICK_FILTER_LABELS: Record<'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES', string> = {
  ALL: 'All Guests',
  REWARD_READY: 'Reward Ready 🎁',
  RECENT_VISITORS: 'Recent Visitors ⏱️',
  DIETARY_NOTES: 'Dietary Notes 🥗'
}

const ALL_QUICK_FILTERS: Array<'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES'> = [
  'ALL', 
  'REWARD_READY', 
  'RECENT_VISITORS', 
  'DIETARY_NOTES'
]

export interface AppCustomerListState {
  searchInput: string
  quickFilter: 'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES'
  page: number
  pageSize: number
  list: CustomerListItem[]
  total: number
  rewardThreshold: number
  loading: boolean
  paymentMethodIcons: Record<PaymentMethod, string>
  paymentMethodLabels: Record<PaymentMethod, string>
  quickFilterLabels: Record<'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES', string>
  allQuickFilters: Array<'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES'>
}

export interface AppCustomerListHandlers {
  handleSearchChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  handleCompositionStart: () => void
  handleCompositionEnd: () => void
  handleClearSearch: () => void
  handleQuickFilterSelect: (filter: 'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES') => void
  handleClearAllFilters: () => void
  handleCustomerClick: (customerId: string) => void
  handleNextPage: () => void
  handlePrevPage: () => void
  formatLastVisit: (dateStr: string | null) => string
}

export const useAppCustomerList = (): {
  state: AppCustomerListState
  handlers: AppCustomerListHandlers
} => {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const initialParams = useMemo(() => AppCustomerList.getParams(searchParams), [searchParams])

  const [searchInput, setSearchInput] = useState(initialParams.searchQuery || '')
  const [appliedSearchQuery, setAppliedSearchQuery] = useState(initialParams.searchQuery || '')
  
  const initialQuickFilter = initialParams.loyaltyStatus === 'REDEEMABLE' 
    ? 'REWARD_READY' 
    : 'ALL'
  
  const [quickFilter, setQuickFilter] = useState<'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES'>(initialQuickFilter)
  const [paymentPreference, setPaymentPreference] = useState<PaymentMethod | undefined>(
    (initialParams.paymentPreference as PaymentMethod) || undefined
  )
  
  const [page, setPage] = useState(1)
  const [pageSize] = useState(20)
  
  const [list, setList] = useState<CustomerListItem[]>([])
  const [total, setTotal] = useState(0)
  const [rewardThreshold, setRewardThreshold] = useState(100)
  const [loading, setLoading] = useState(true)

  const isComposingRef = useRef(false)

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setSearchInput(val)
    if (!isComposingRef.current) {
      setAppliedSearchQuery(val)
      setPage(1)
    }
  }, [])

  const handleCompositionStart = useCallback(() => {
    isComposingRef.current = true
  }, [])

  const handleCompositionEnd = useCallback(() => {
    isComposingRef.current = false
    setAppliedSearchQuery(searchInput)
    setPage(1)
  }, [searchInput])

  const handleClearSearch = useCallback(() => {
    setSearchInput('')
    setAppliedSearchQuery('')
    setPage(1)
  }, [])

  const handleQuickFilterSelect = useCallback((filter: 'ALL' | 'REWARD_READY' | 'RECENT_VISITORS' | 'DIETARY_NOTES') => {
    setQuickFilter(filter)
    setPage(1)
  }, [])

  const handleClearAllFilters = useCallback(() => {
    setSearchInput('')
    setAppliedSearchQuery('')
    setQuickFilter('ALL')
    setPaymentPreference(undefined)
    setPage(1)
  }, [])

  const handleCustomerClick = useCallback((customerId: string) => {
    AppCustomerDetail.navigateToDetail(router, { customerId })
  }, [router])

  const handleNextPage = useCallback(() => {
    setPage(p => p + 1)
  }, [])

  const handlePrevPage = useCallback(() => {
    setPage(p => Math.max(1, p - 1))
  }, [])

  const formatLastVisit = (dateStr: string | null) => {
    if (!dateStr) return 'Never'
    return dateStr.substring(0, 10) 
  }

  const fetchData = useCallback(async () => {
    setLoading(true)
    try {
      const data = await getAppCustomerList({
        searchQuery: appliedSearchQuery,
        quickFilter,
        paymentPreference,
        page,
        pageSize
      })
      const threshold = data.rewardThreshold
      const mappedList: CustomerListItem[] = data.list.map(item => ({
        ...item,
        customer_hasDietaryWarning: !!item.customer_dietaryNotesText,
        customer_isRewardReady: item.customer_loyaltyPoints >= threshold
      }))
      setList(mappedList)
      setTotal(data.total)
      setRewardThreshold(threshold)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to fetch customer list')
    } finally {
      setLoading(false)
    }
  }, [appliedSearchQuery, quickFilter, paymentPreference, page, pageSize])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return {
    state: {
      searchInput,
      quickFilter,
      page,
      pageSize,
      list,
      total,
      rewardThreshold,
      loading,
      paymentMethodIcons: PAYMENT_METHOD_ICONS,
      paymentMethodLabels: PAYMENT_METHOD_LABELS,
      quickFilterLabels: QUICK_FILTER_LABELS,
      allQuickFilters: ALL_QUICK_FILTERS
    },
    handlers: {
      handleSearchChange,
      handleCompositionStart,
      handleCompositionEnd,
      handleClearSearch,
      handleQuickFilterSelect,
      handleClearAllFilters,
      handleCustomerClick,
      handleNextPage,
      handlePrevPage,
      formatLastVisit
    }
  }
}
