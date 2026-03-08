import { createServiceClient } from '@/lib/supabase'
import { parseRSS } from './parsers/rss'
import { structureEvent } from './structurer'
import { calculateImportanceScore } from './scoring'
import { RawArticle } from './types'

export interface PipelineResult {
  sourceId: string
  sourceName: string
  articlesFound: number
  articlesNew: number
  eventsCreated: number
  status: 'success' | 'error'
  error?: string
}

export async function runIngestionForSource(sourceId: string): Promise<PipelineResult> {
  const supabase = createServiceClient()

  // 1. Fetch source config
  const { data: source, error: sourceError } = await supabase
    .from('sources')
    .select('*')
    .eq('id', sourceId)
    .single()

  if (sourceError || !source) {
    return { sourceId, sourceName: '', articlesFound: 0, articlesNew: 0, eventsCreated: 0, status: 'error', error: 'Source not found' }
  }

  let articlesFound = 0
  let articlesNew = 0
  let eventsCreated = 0

  try {
    // 2. Parse source
    let parseResult: { articles: RawArticle[]; error?: string } = { articles: [] }

    if (source.parser_type === 'rss') {
      parseResult = await parseRSS(source.url, source.id, source.name)
    }

    if (parseResult.error) throw new Error(parseResult.error)

    articlesFound = parseResult.articles.length

    // 3. Upsert articles + create events
    for (const raw of parseResult.articles) {
      if (!raw.url || !raw.title) continue

      // Check if article already exists
      const { data: existing } = await supabase
        .from('articles')
        .select('id')
        .eq('url', raw.url)
        .single()

      if (existing) continue

      // Insert article
      const { data: article, error: articleError } = await supabase
        .from('articles')
        .insert({
          source_id: source.id,
          url: raw.url,
          title: raw.title,
          raw_content: raw.body.slice(0, 10000),
          summary: raw.summary.slice(0, 500),
          author: raw.author,
          published_at: raw.publishedAt,
          language: 'en',
        })
        .select('id')
        .single()

      if (articleError || !article) continue
      articlesNew++

      // Skip AI structuring if no API key
      if (!process.env.ANTHROPIC_API_KEY) continue

      // Structure event with AI
      const structured = await structureEvent(raw)

      // Skip low-confidence events
      if (structured.confidence < 0.3) continue

      // Calculate importance
      const importance = calculateImportanceScore({
        title: raw.title,
        body: raw.body,
        sourceType: source.source_type,
        companies: structured.companies,
        confidence: structured.confidence,
        isOfficial: ['newsroom', 'regulator'].includes(source.source_type),
      })

      // Insert event
      const { data: event, error: eventError } = await supabase
        .from('events')
        .insert({
          article_id: article.id,
          event_type: structured.event_type,
          why_it_matters: structured.why_it_matters,
          business_opportunity: structured.business_opportunity,
          confidence: structured.confidence,
          importance_score: importance,
          region: structured.region,
        })
        .select('id')
        .single()

      if (eventError || !event) continue
      eventsCreated++

      // Insert themes
      if (structured.themes.length > 0) {
        await supabase.from('event_themes').insert(
          structured.themes.map(theme => ({ event_id: event.id, theme }))
        )
      }

      // Upsert companies and link
      for (const comp of structured.companies) {
        if (!comp.name) continue
        const slug = comp.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

        const { data: company } = await supabase
          .from('companies')
          .upsert({ name: comp.name, slug, company_type: 'other', region: structured.region[0] ?? null }, { onConflict: 'slug', ignoreDuplicates: true })
          .select('id')
          .single()

        if (company) {
          await supabase.from('event_companies').insert({
            event_id: event.id,
            company_id: company.id,
            role: comp.role,
          }).select()
        }
      }
    }

    // 4. Update source health
    await supabase
      .from('sources')
      .update({ last_fetched_at: new Date().toISOString(), health_status: 'healthy', error_message: null })
      .eq('id', sourceId)

    // 5. Log ingestion
    await supabase.from('ingestion_logs').insert({
      source_id: sourceId,
      status: 'success',
      articles_found: articlesFound,
      articles_new: articlesNew,
      message: `Created ${eventsCreated} events`,
    })

    return { sourceId, sourceName: source.name, articlesFound, articlesNew, eventsCreated, status: 'success' }
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'

    await supabase
      .from('sources')
      .update({ health_status: 'error', error_message: message.slice(0, 200) })
      .eq('id', sourceId)

    await supabase.from('ingestion_logs').insert({
      source_id: sourceId,
      status: 'error',
      articles_found: articlesFound,
      articles_new: articlesNew,
      message: message.slice(0, 500),
    })

    return { sourceId, sourceName: source.name, articlesFound, articlesNew, eventsCreated, status: 'error', error: message }
  }
}

export async function runAllIngestion(): Promise<PipelineResult[]> {
  const supabase = createServiceClient()

  const { data: sources } = await supabase
    .from('sources')
    .select('id')
    .eq('is_active', true)

  if (!sources) return []

  const results = await Promise.allSettled(
    sources.map(s => runIngestionForSource(s.id))
  )

  return results.map(r => r.status === 'fulfilled' ? r.value : {
    sourceId: '', sourceName: '', articlesFound: 0, articlesNew: 0, eventsCreated: 0, status: 'error' as const, error: 'Promise rejected'
  })
}
