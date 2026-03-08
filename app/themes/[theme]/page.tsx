'use client'
import { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, Tag, TrendingUp } from 'lucide-react'
import { THEME_LABELS } from '@/lib/types'
import { MOCK_EVENTS, MOCK_OPPORTUNITY_CARDS } from '@/lib/mock-data'
import EventCard from '@/components/EventCard'

export default function ThemeDetailPage({ params }: { params: Promise<{ theme: string }> }) {
  const { theme } = use(params)
  const label = THEME_LABELS[theme] ?? theme
  const card = MOCK_OPPORTUNITY_CARDS.find(c => c.theme === theme)

  const events = MOCK_EVENTS.filter(e =>
    e.event_themes?.some(et => et.theme === theme)
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/themes" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300">
        <ArrowLeft className="w-4 h-4" /> Back to Themes
      </Link>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs text-gray-500 mb-1 block">#{theme}</span>
            <h1 className="text-2xl font-bold text-white mb-2">{label}</h1>
            {card && <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">{card.description}</p>}
          </div>
          <Tag className="w-8 h-8 text-indigo-400 flex-shrink-0" />
        </div>

        {card && (
          <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-800">
            <div className="text-center">
              <p className="text-2xl font-bold text-white">{card.recentCount}</p>
              <p className="text-xs text-gray-500">30d events</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-white">{card.companyCount}</p>
              <p className="text-xs text-gray-500">companies</p>
            </div>
            <div className="text-center">
              <p className={`text-2xl font-bold ${card.growthRate >= 100 ? 'text-red-400' : 'text-green-400'}`}>+{card.growthRate}%</p>
              <p className="text-xs text-gray-500">growth rate</p>
            </div>
          </div>
        )}
      </div>

      {card?.opportunity && (
        <div className="bg-indigo-950/30 border border-indigo-800/30 rounded-xl p-4">
          <p className="text-xs font-semibold text-indigo-400 mb-1">Business Opportunity</p>
          <p className="text-sm text-gray-200">{card.opportunity}</p>
        </div>
      )}

      <div>
        <h2 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-indigo-400" /> Recent Events
        </h2>
        {events.length === 0 ? (
          <div className="text-center py-10 text-gray-600 text-sm bg-gray-900 border border-gray-800 rounded-xl">
            No events found for this theme
          </div>
        ) : (
          <div className="space-y-3">
            {events.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        )}
      </div>
    </div>
  )
}
