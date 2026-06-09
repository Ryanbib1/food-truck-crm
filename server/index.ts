import express, { Request, Response, NextFunction }  from "express";
import { handleEntityRequest } from "./entity-handler"
import { Router } from 'express';
import prisma from './prisma'
export { prisma } from './entities';

interface FeedbackExtractionPayload {
  sentiment_score: number
  actionable_need: string
}

const clampSentimentScore = (value: number): number => {
  if (!Number.isFinite(value)) return 3
  return Math.max(1, Math.min(5, Math.round(value)))
}

const normalizeActionableNeed = (value: unknown): string => {
  const text = typeof value === 'string' ? value.trim() : ''
  return text.length > 0 ? text.slice(0, 255) : 'No actionable need identified'
}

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

const extractSmsFeedbackWithLLM = async (smsBody: string): Promise<FeedbackExtractionPayload> => {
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

const router: Router = express.Router();
router.use(express.urlencoded({ extended: true }));
router.use(express.json());

router.post("/api/crm/twilio/webhook", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const from = typeof req.body?.From === 'string' ? req.body.From.trim() : ''
    const body = typeof req.body?.Body === 'string' ? req.body.Body.trim() : ''

    if (!from || !body) {
      res.status(400).json({ error: 'Missing sender or message body' })
      return
    }

    const normalizedPhone = from.replace(/\D/g, '')
    const customer = await prisma.customer.findFirst({
      where: { phone: normalizedPhone }
    })

    if (!customer) {
      res.status(202).json({ accepted: false, reason: 'Customer not found' })
      return
    }

    const extracted = await extractSmsFeedbackWithLLM(body)

    const feedback = await prisma.sms_feedback.create({
      data: {
        customerId: customer.id,
        smsBody: body,
        sentimentScore: extracted.sentiment_score,
        actionableNeed: extracted.actionable_need,
        receivedAt: new Date()
      }
    })

    res.status(200).json({
      accepted: true,
      feedbackId: feedback.id,
      sentiment_score: feedback.sentimentScore,
      actionable_need: feedback.actionableNeed
    })
  } catch (error) {
    next(error)
  }
});

router.post("/api/crm/feedback/extract", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const smsBody = typeof req.body?.smsBody === 'string' ? req.body.smsBody : ''
    if (!smsBody.trim()) {
      res.status(400).json({ error: 'smsBody is required' })
      return
    }

    const extracted = await extractSmsFeedbackWithLLM(smsBody)
    res.status(200).json(extracted)
  } catch (error) {
    next(error)
  }
});

router.post("/api/entities", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { entity, method, args } = req.body;
    const result = await handleEntityRequest(entity, method, args);
    res.json(result);
  } catch (error) {
    next(error); // 将错误传递给错误处理中间件
  }
});

router.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(`模块错误: ${err.message}`);
  res.status(500).json({ error: '模块内部错误' });
});

export const path = '/BACKEND_PROJ_9199689c_snap_20260603_065242_454_snap_20260603_065242_454';

// 或者导出为对象
const routeModule = {
  path,
  router
};

export default routeModule;
