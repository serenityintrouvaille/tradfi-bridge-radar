import Parser from 'rss-parser'
import { RawArticle, ParseResult } from '../types'

const parser = new Parser({
  timeout: 15000,
  headers: {
    'User-Agent': 'BridgeRadar/1.0 (+https://bridgeradar.vercel.app/about)',
  },
})

export async function parseRSS(url: string, sourceId: string, sourceName: string): Promise<ParseResult> {
  try {
    const feed = await parser.parseURL(url)

    const articles: RawArticle[] = feed.items.slice(0, 20).map(item => ({
      url: item.link ?? item.guid ?? '',
      title: item.title ?? '',
      summary: item.contentSnippet ?? item.summary ?? '',
      body: item.content ?? item.contentSnippet ?? '',
      author: item.creator ?? item.author ?? '',
      publishedAt: item.isoDate ?? item.pubDate ?? new Date().toISOString(),
      sourceName,
      sourceId,
    })).filter(a => a.url && a.title)

    return { articles }
  } catch (err) {
    return {
      articles: [],
      error: err instanceof Error ? err.message : 'RSS parse failed',
    }
  }
}
