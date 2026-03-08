import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { MOCK_SOURCES } from '@/lib/mock-data'

export async function GET(req: NextRequest) {
  const secret = req.headers.get('x-admin-secret')
  if (secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const supabase = createServiceClient()
    const { data: sources, error } = await supabase
      .from('sources')
      .select('*')
      .order('health_status')

    if (error) throw error

    const { data: logs } = await supabase
      .from('ingestion_logs')
      .select('*, sources(name)')
      .order('created_at', { ascending: false })
      .limit(50)

    return NextResponse.json({ sources, logs })
  } catch {
    return NextResponse.json({ sources: MOCK_SOURCES, logs: [] })
  }
}
