import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { z } from 'zod'

const SaveSchema = z.object({
  eventId: z.string().uuid(),
  sessionId: z.string().min(1),
  action: z.enum(['save', 'unsave']).default('save'),
})

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { eventId, sessionId, action } = SaveSchema.parse(body)

    const supabase = createServiceClient()

    if (action === 'unsave') {
      await supabase
        .from('saved_items')
        .delete()
        .eq('event_id', eventId)
        .eq('session_id', sessionId)
      return NextResponse.json({ success: true, action: 'unsaved' })
    }

    const { error } = await supabase
      .from('saved_items')
      .upsert({ event_id: eventId, session_id: sessionId })

    if (error) throw error

    return NextResponse.json({ success: true, action: 'saved' })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

export async function GET(req: NextRequest) {
  const sessionId = req.nextUrl.searchParams.get('sessionId')
  if (!sessionId) return NextResponse.json({ savedIds: [] })

  try {
    const supabase = createServiceClient()
    const { data } = await supabase
      .from('saved_items')
      .select('event_id')
      .eq('session_id', sessionId)

    return NextResponse.json({ savedIds: data?.map(d => d.event_id) ?? [] })
  } catch {
    return NextResponse.json({ savedIds: [] })
  }
}
