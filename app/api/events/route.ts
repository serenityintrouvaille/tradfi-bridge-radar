import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { MOCK_EVENTS } from '@/lib/mock-data'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const q = searchParams.get('q') ?? ''
  const eventType = searchParams.get('eventType') ?? ''
  const theme = searchParams.get('theme') ?? ''
  const region = searchParams.get('region') ?? ''
  const minImportance = parseFloat(searchParams.get('minImportance') ?? '0')
  const page = parseInt(searchParams.get('page') ?? '1')
  const limit = 20

  // Try Supabase, fall back to mock data
  try {
    const supabase = createServiceClient()
    let query = supabase
      .from('events')
      .select(`
        *,
        articles(*, sources(*)),
        event_companies(company_id, role, companies(*)),
        event_themes(theme)
      `)
      .gte('importance_score', minImportance)
      .order('importance_score', { ascending: false })
      .range((page - 1) * limit, page * limit - 1)

    if (eventType) query = query.eq('event_type', eventType)
    if (region) query = query.contains('region', [region])

    const { data, error } = await query

    if (error) throw error

    return NextResponse.json({ events: data, page, total: data?.length ?? 0 })
  } catch {
    // Fall back to mock data in dev / when Supabase is not configured
    let filtered = [...MOCK_EVENTS]
    if (q) {
      const ql = q.toLowerCase()
      filtered = filtered.filter(e =>
        e.articles?.title?.toLowerCase().includes(ql) ||
        e.event_companies?.some(ec => ec.companies.name.toLowerCase().includes(ql))
      )
    }
    if (eventType) filtered = filtered.filter(e => e.event_type === eventType)
    if (theme) filtered = filtered.filter(e => e.event_themes?.some(et => et.theme === theme))
    if (region) filtered = filtered.filter(e => e.region.includes(region))
    filtered = filtered.filter(e => e.importance_score >= minImportance)

    return NextResponse.json({ events: filtered, page, total: filtered.length, mock: true })
  }
}
