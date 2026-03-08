import { NextRequest, NextResponse } from 'next/server'
import { runAllIngestion } from '@/lib/ingestion/pipeline'

export const maxDuration = 300 // 5 minutes

export async function GET(req: NextRequest) {
  // Verify Vercel cron secret
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const results = await runAllIngestion()

    const summary = {
      total: results.length,
      success: results.filter(r => r.status === 'success').length,
      errors: results.filter(r => r.status === 'error').length,
      totalNew: results.reduce((a, r) => a + r.articlesNew, 0),
      totalEvents: results.reduce((a, r) => a + r.eventsCreated, 0),
    }

    console.log('[CRON] Ingestion complete:', summary)
    return NextResponse.json({ ok: true, summary, results })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    console.error('[CRON] Ingestion failed:', message)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
