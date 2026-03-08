export interface RawArticle {
  url: string
  title: string
  summary: string
  body: string
  author: string
  publishedAt: string
  sourceName: string
  sourceId: string
}

export interface StructuredEvent {
  event_type: string
  themes: string[]
  region: string[]
  companies: Array<{ name: string; role: string }>
  why_it_matters: string
  business_opportunity: string
  confidence: number
}

export interface ParseResult {
  articles: RawArticle[]
  error?: string
}
