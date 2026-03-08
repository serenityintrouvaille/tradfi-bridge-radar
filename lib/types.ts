export type EventType =
  | 'partnership' | 'product_launch' | 'pilot' | 'integration'
  | 'acquisition' | 'investment' | 'expansion' | 'licensing'
  | 'infrastructure_upgrade' | 'settlement_initiative' | 'tokenization'
  | 'custody' | 'stablecoin_launch' | 'card_program' | 'regulatory_move' | 'other'

export type Theme =
  | 'stablecoin' | 'tokenization' | 'custody' | 'payments' | 'cross_border'
  | 'merchant_acceptance' | 'settlement' | 'treasury' | 'rwa' | 'institutional_access'
  | 'compliance' | 'on_off_ramp' | 'wallet' | 'card' | 'api_infra' | 'trading'
  | 'lending' | 'derivatives'

export type CompanyType = 'bank' | 'exchange' | 'payment' | 'infra' | 'regulator' | 'issuer' | 'fintech' | 'other'

export interface Source {
  id: string
  name: string
  url: string
  source_type: string
  parser_type: string
  is_active: boolean
  refresh_minutes: number
  last_fetched_at: string | null
  health_status: string
  error_message: string | null
  created_at: string
}

export interface Article {
  id: string
  source_id: string
  url: string
  title: string
  raw_content: string | null
  summary: string | null
  author: string | null
  published_at: string | null
  language: string
  created_at: string
  sources?: Source
}

export interface Company {
  id: string
  name: string
  slug: string
  company_type: CompanyType
  region: string | null
  website: string | null
  logo_url: string | null
  created_at: string
}

export interface Event {
  id: string
  article_id: string
  event_type: EventType
  why_it_matters: string | null
  business_opportunity: string | null
  confidence: number
  importance_score: number
  cluster_id: string | null
  region: string[]
  created_at: string
  articles?: Article & { sources?: Source }
  event_companies?: Array<{ company_id: string; role: string; companies: Company }>
  event_themes?: Array<{ theme: string }>
}

export interface IngestionLog {
  id: string
  source_id: string
  status: string
  articles_found: number
  articles_new: number
  message: string | null
  created_at: string
  sources?: Source
}

export interface OpportunityCard {
  theme: Theme
  label: string
  description: string
  recentCount: number
  companyCount: number
  growthRate: number
  topEvent?: string
  opportunity: string
}

export const EVENT_TYPE_LABELS: Record<string, string> = {
  partnership: 'Partnership',
  product_launch: 'Product Launch',
  pilot: 'Pilot',
  integration: 'Integration',
  acquisition: 'Acquisition',
  investment: 'Investment',
  expansion: 'Expansion',
  licensing: 'Licensing',
  infrastructure_upgrade: 'Infra Upgrade',
  settlement_initiative: 'Settlement',
  tokenization: 'Tokenization',
  custody: 'Custody',
  stablecoin_launch: 'Stablecoin Launch',
  card_program: 'Card Program',
  regulatory_move: 'Regulatory Move',
  other: 'Other',
}

export const THEME_LABELS: Record<string, string> = {
  stablecoin: 'Stablecoin',
  tokenization: 'Tokenization',
  custody: 'Custody',
  payments: 'Payments',
  cross_border: 'Cross-Border',
  merchant_acceptance: 'Merchant Acceptance',
  settlement: 'Settlement',
  treasury: 'Treasury',
  rwa: 'RWA',
  institutional_access: 'Institutional Access',
  compliance: 'Compliance',
  on_off_ramp: 'On/Off Ramp',
  wallet: 'Wallet',
  card: 'Card',
  api_infra: 'API Infrastructure',
  trading: 'Trading',
  lending: 'Lending',
  derivatives: 'Derivatives',
}

export const COMPANY_TYPE_COLORS: Record<string, string> = {
  bank: 'bg-blue-100 text-blue-800',
  exchange: 'bg-orange-100 text-orange-800',
  payment: 'bg-green-100 text-green-800',
  infra: 'bg-purple-100 text-purple-800',
  regulator: 'bg-red-100 text-red-800',
  issuer: 'bg-yellow-100 text-yellow-800',
  fintech: 'bg-teal-100 text-teal-800',
  other: 'bg-gray-100 text-gray-800',
}

export const EVENT_TYPE_COLORS: Record<string, string> = {
  partnership: 'bg-blue-100 text-blue-700',
  product_launch: 'bg-green-100 text-green-700',
  pilot: 'bg-yellow-100 text-yellow-700',
  integration: 'bg-purple-100 text-purple-700',
  acquisition: 'bg-red-100 text-red-700',
  investment: 'bg-emerald-100 text-emerald-700',
  expansion: 'bg-cyan-100 text-cyan-700',
  tokenization: 'bg-indigo-100 text-indigo-700',
  custody: 'bg-violet-100 text-violet-700',
  stablecoin_launch: 'bg-lime-100 text-lime-700',
  card_program: 'bg-pink-100 text-pink-700',
  regulatory_move: 'bg-orange-100 text-orange-700',
  other: 'bg-gray-100 text-gray-700',
}
