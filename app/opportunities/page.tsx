import { Globe, TrendingUp, Zap } from 'lucide-react'
import OpportunityCard from '@/components/OpportunityCard'
import { MOCK_OPPORTUNITY_CARDS } from '@/lib/mock-data'

export default function OpportunitiesPage() {
  const sorted = [...MOCK_OPPORTUNITY_CARDS].sort((a, b) => b.growthRate - a.growthRate)
  const hot = sorted.filter(c => c.growthRate >= 100)
  const rising = sorted.filter(c => c.growthRate >= 50 && c.growthRate < 100)
  const stable = sorted.filter(c => c.growthRate < 50)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-bold text-white mb-1">Opportunity Map</h1>
          <p className="text-sm text-gray-500">Where TradFi × Crypto deal flow is concentrating — last 30 days</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 border border-gray-800 rounded-lg px-3 py-2">
          <Globe className="w-4 h-4" /> 30-day window
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-xs text-gray-500">
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-red-500" /> Hot (&gt;100% growth)</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-500" /> Rising (50-100%)</span>
        <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-500" /> Stable (&lt;50%)</span>
      </div>

      {/* Hot section */}
      {hot.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-red-400 flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4" /> Hot — Explosive Growth
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hot.map(card => <OpportunityCard key={card.theme} card={card} />)}
          </div>
        </div>
      )}

      {/* Rising section */}
      {rising.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-yellow-400 flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4" /> Rising — Strong Momentum
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rising.map(card => <OpportunityCard key={card.theme} card={card} />)}
          </div>
        </div>
      )}

      {/* Stable section */}
      {stable.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-400 flex items-center gap-2 mb-4">
            Stable — Maturing
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stable.map(card => <OpportunityCard key={card.theme} card={card} />)}
          </div>
        </div>
      )}

      {/* Summary row */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
        <h2 className="text-sm font-semibold text-white mb-4">Market Signals Summary</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Total Events (30d)', value: MOCK_OPPORTUNITY_CARDS.reduce((a, c) => a + c.recentCount, 0) },
            { label: 'Active Themes', value: MOCK_OPPORTUNITY_CARDS.length },
            { label: 'Unique Companies', value: MOCK_OPPORTUNITY_CARDS.reduce((a, c) => a + c.companyCount, 0) },
            { label: 'Avg Growth Rate', value: `+${Math.round(MOCK_OPPORTUNITY_CARDS.reduce((a, c) => a + c.growthRate, 0) / MOCK_OPPORTUNITY_CARDS.length)}%` },
          ].map(({ label, value }) => (
            <div key={label}>
              <p className="text-xl font-bold text-white">{value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
