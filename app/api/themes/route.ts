import { NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { THEME_LABELS } from '@/lib/types'
import { MOCK_OPPORTUNITY_CARDS } from '@/lib/mock-data'

export async function GET() {
  try {
    const supabase = createServiceClient()
    const { data, error } = await supabase
      .from('event_themes')
      .select('theme')

    if (error) throw error

    const counts: Record<string, number> = {}
    data?.forEach(row => {
      counts[row.theme] = (counts[row.theme] ?? 0) + 1
    })

    const themes = Object.entries(THEME_LABELS).map(([key, label]) => ({
      key,
      label,
      count: counts[key] ?? 0,
    })).sort((a, b) => b.count - a.count)

    return NextResponse.json(themes)
  } catch {
    const themes = Object.entries(THEME_LABELS).map(([key, label]) => {
      const card = MOCK_OPPORTUNITY_CARDS.find(c => c.theme === key)
      return { key, label, count: card?.recentCount ?? 0, growth: card?.growthRate ?? 0 }
    })
    return NextResponse.json(themes)
  }
}
