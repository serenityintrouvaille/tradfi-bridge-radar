/**
 * Importance scoring algorithm for TradFi-Crypto events.
 * Returns a score from 0-10.
 */

const STRATEGIC_KEYWORDS: Record<string, number> = {
  launch: 1.2,
  partnership: 1.5,
  integration: 1.3,
  settlement: 1.4,
  tokenized: 1.5,
  stablecoin: 1.4,
  merchant: 1.2,
  card: 1.1,
  custody: 1.3,
  institutional: 1.4,
  pilot: 1.0,
  strategic: 1.2,
  acquisition: 1.6,
  investment: 1.3,
  expand: 1.1,
  milestone: 1.0,
  'billion': 1.5,
  'million': 1.1,
  regulation: 1.2,
  approval: 1.3,
  license: 1.3,
}

const TIER1_COMPANIES = new Set([
  'visa', 'mastercard', 'jpmorgan', 'blackrock', 'fidelity', 'goldman sachs',
  'paypal', 'stripe', 'coinbase', 'circle', 'ripple', 'binance',
])

const TIER2_COMPANIES = new Set([
  'fireblocks', 'chainalysis', 'kraken', 'paxos', 'anchorage', 'robinhood',
  'okx', 'tether', 'uniswap', 'aave',
])

const SOURCE_WEIGHTS: Record<string, number> = {
  newsroom: 1.4,
  regulator: 1.5,
  research: 1.2,
  media: 1.0,
  blog: 0.9,
}

export function calculateImportanceScore(params: {
  title: string
  body: string
  sourceType: string
  companies: Array<{ name: string }>
  confidence: number
  isOfficial: boolean
}): number {
  const { title, body, sourceType, companies, confidence, isOfficial } = params
  const text = `${title} ${body}`.toLowerCase()

  // Base score
  let score = 3.0

  // Keyword weighting
  let keywordBonus = 0
  for (const [kw, weight] of Object.entries(STRATEGIC_KEYWORDS)) {
    if (text.includes(kw)) keywordBonus += weight - 1
  }
  score += Math.min(keywordBonus, 2.5)

  // Company tier weighting
  let companyBonus = 0
  for (const company of companies) {
    const name = company.name.toLowerCase()
    if (TIER1_COMPANIES.has(name)) companyBonus += 0.8
    else if (TIER2_COMPANIES.has(name)) companyBonus += 0.4
    else companyBonus += 0.1
  }
  score += Math.min(companyBonus, 1.5)

  // Source type bonus
  score += (SOURCE_WEIGHTS[sourceType] ?? 1.0) - 1.0

  // Official source bonus
  if (isOfficial) score += 0.5

  // Confidence multiplier
  score *= (0.7 + confidence * 0.3)

  return Math.min(10, Math.max(0, parseFloat(score.toFixed(2))))
}
