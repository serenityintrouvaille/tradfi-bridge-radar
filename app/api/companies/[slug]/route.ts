import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { MOCK_COMPANIES, MOCK_EVENTS } from '@/lib/mock-data'

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  try {
    const supabase = createServiceClient()
    const { data: company, error } = await supabase
      .from('companies')
      .select('*')
      .eq('slug', slug)
      .single()

    if (error) throw error

    const { data: events } = await supabase
      .from('events')
      .select(`
        *,
        articles(*, sources(*)),
        event_companies!inner(company_id, role, companies(*)),
        event_themes(theme)
      `)
      .eq('event_companies.company_id', company.id)
      .order('created_at', { ascending: false })
      .limit(30)

    return NextResponse.json({ company, events: events ?? [] })
  } catch {
    const company = MOCK_COMPANIES.find(c => c.slug === slug)
    if (!company) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const events = MOCK_EVENTS.filter(e =>
      e.event_companies?.some(ec => ec.companies.slug === slug)
    )

    return NextResponse.json({ company, events })
  }
}
