import Anthropic from '@anthropic-ai/sdk'
import { z } from 'zod'
import { RawArticle, StructuredEvent } from './types'

const client = new Anthropic()

const EventSchema = z.object({
  event_type: z.enum([
    'partnership', 'product_launch', 'pilot', 'integration', 'acquisition',
    'investment', 'expansion', 'licensing', 'infrastructure_upgrade',
    'settlement_initiative', 'tokenization', 'custody', 'stablecoin_launch',
    'card_program', 'regulatory_move', 'other',
  ]),
  themes: z.array(z.enum([
    'stablecoin', 'tokenization', 'custody', 'payments', 'cross_border',
    'merchant_acceptance', 'settlement', 'treasury', 'rwa', 'institutional_access',
    'compliance', 'on_off_ramp', 'wallet', 'card', 'api_infra', 'trading',
    'lending', 'derivatives',
  ])).max(4),
  region: z.array(z.string()).max(4),
  companies: z.array(z.object({ name: z.string(), role: z.string() })).max(6),
  why_it_matters: z.string().max(300),
  business_opportunity: z.string().max(300),
  confidence: z.number().min(0).max(1),
})

const SYSTEM_PROMPT = `You are an expert analyst of TradFi-Crypto collaborations.
Given a news article, extract structured intelligence about the partnership/event.
Focus on: what companies are involved, what kind of collaboration it is, what themes it touches,
and most importantly: why it matters for business development and what opportunities it creates.
Be precise, factual, and concise. Return valid JSON only.`

export async function structureEvent(article: RawArticle): Promise<StructuredEvent> {
  const prompt = `Title: ${article.title}
Source: ${article.sourceName}
Published: ${article.publishedAt}
URL: ${article.url}

Content:
${article.body.slice(0, 2000)}

Extract structured intelligence and return JSON matching this schema:
{
  "event_type": "partnership|product_launch|pilot|integration|acquisition|investment|expansion|licensing|infrastructure_upgrade|settlement_initiative|tokenization|custody|stablecoin_launch|card_program|regulatory_move|other",
  "themes": ["stablecoin"|"tokenization"|"custody"|"payments"|"cross_border"|"merchant_acceptance"|"settlement"|"treasury"|"rwa"|"institutional_access"|"compliance"|"on_off_ramp"|"wallet"|"card"|"api_infra"|"trading"|"lending"|"derivatives"],
  "region": ["US"|"EU"|"APAC"|"LATAM"|"MEA"|"Global"],
  "companies": [{"name": "Company Name", "role": "payment_network|exchange|bank|issuer|infra|regulator|fintech|other"}],
  "why_it_matters": "2-3 sentence strategic significance for business development",
  "business_opportunity": "1-2 sentence specific opportunity for new entrants or adjacent players",
  "confidence": 0.0-1.0
}`

  try {
    const response = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = response.content[0].type === 'text' ? response.content[0].text : ''
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('No JSON in response')

    const parsed = JSON.parse(jsonMatch[0])
    return EventSchema.parse(parsed)
  } catch {
    // Rule-based fallback
    return ruleBased(article)
  }
}

function ruleBased(article: RawArticle): StructuredEvent {
  const text = `${article.title} ${article.body}`.toLowerCase()

  const event_type = text.includes('acqui') ? 'acquisition'
    : text.includes('launch') || text.includes('release') ? 'product_launch'
    : text.includes('pilot') ? 'pilot'
    : text.includes('integrat') ? 'integration'
    : text.includes('partner') ? 'partnership'
    : text.includes('tokeniz') ? 'tokenization'
    : text.includes('custody') ? 'custody'
    : text.includes('invest') ? 'investment'
    : 'other'

  const themes: StructuredEvent['themes'] = []
  if (text.includes('stablecoin') || text.includes('usdc') || text.includes('usdt')) themes.push('stablecoin')
  if (text.includes('tokeniz') || text.includes('rwa')) themes.push('tokenization')
  if (text.includes('custody')) themes.push('custody')
  if (text.includes('payment') || text.includes('pay')) themes.push('payments')
  if (text.includes('cross-border') || text.includes('cross border') || text.includes('remittance')) themes.push('cross_border')
  if (text.includes('settlement')) themes.push('settlement')
  if (themes.length === 0) themes.push('payments')

  return {
    event_type,
    themes,
    region: ['US'],
    companies: [],
    why_it_matters: 'This event signals continued convergence between traditional financial institutions and crypto infrastructure.',
    business_opportunity: 'Adjacent service providers in compliance, custody, and payment rails may find partnership opportunities.',
    confidence: 0.4,
  }
}
