import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { MOCK_EVENTS } from '@/lib/mock-data'

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  try {
    const supabase = createServiceClient()
    const { data, error } = await supabase
      .from('events')
      .select(`
        *,
        articles(*, sources(*)),
        event_companies(company_id, role, companies(*)),
        event_themes(theme)
      `)
      .eq('id', id)
      .single()

    if (error) throw error
    if (!data) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json(data)
  } catch {
    const event = MOCK_EVENTS.find(e => e.id === id)
    if (!event) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    return NextResponse.json(event)
  }
}
