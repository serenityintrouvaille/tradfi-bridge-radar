import Link from 'next/link'
import { TrendingUp, Zap, Building2, Globe, ArrowRight, AlertCircle } from 'lucide-react'
import EventCard from '@/components/EventCard'
import OpportunityCard from '@/components/OpportunityCard'
import { MOCK_EVENTS, MOCK_OPPORTUNITY_CARDS } from '@/lib/mock-data'

const SURGE_THEMES = [
  { label: 'Stablecoin Payments', count: 47, delta: '+85%', color: 'text-green-400' },
  { label: 'Tokenized RWA', count: 38, delta: '+120%', color: 'text-green-400' },
  { label: 'Institutional Custody', count: 31, delta: '+42%', color: 'text-yellow-400' },
  { label: 'Cross-Border Settlement', count: 28, delta: '+67%', color: 'text-green-400' },
  { label: 'Card Programs', count: 19, delta: '+38%', color: 'text-yellow-400' },
]

const NEW_COMPANIES = [
  { name: 'Standard Chartered', type: 'bank', region: 'APAC', theme: 'custody' },
  { name: 'Nubank', type: 'fintech', region: 'LATAM', theme: 'stablecoin' },
  { name: 'HSBC', type: 'bank', region: 'EU', theme: 'tokenization' },
]

export default function HomePage() {
  const topEvents = MOCK_EVENTS.slice(0, 5)
  const topOpportunities = MOCK_OPPORTUNITY_CARDS.slice(0, 3)

  return (
    <div className="space-y-8">
      {/* Hero header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Bridge Radar</h1>
          <p className="text-sm text-gray-400">TradFi × Crypto collaboration intelligence · Updated every 15 min</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs text-green-400 bg-green-900/20 border border-green-800/30 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Live · 20 sources active
          </span>
          <Link href="/events" className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 border border-indigo-800/50 px-3 py-1.5 rounded-full transition-colors">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Events Today', value: '34', icon: Zap, color: 'text-indigo-400' },
          { label: 'Surge Themes', value: '5', icon: TrendingUp, color: 'text-green-400' },
          { label: 'New Companies', value: '3', icon: Building2, color: 'text-blue-400' },
          { label: 'Regions Active', value: '4', icon: Globe, color: 'text-purple-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Icon className={`w-4 h-4 ${color}`} />
              <span className="text-xs text-gray-500">{label}</span>
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top 5 events */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" /> Today&apos;s Key Signals
            </h2>
            <Link href="/events" className="text-xs text-gray-500 hover:text-gray-300 flex items-center gap-1">
              See all <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {topEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Surge themes */}
          <div>
            <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-green-400" /> Surge Themes
            </h2>
            <div className="bg-gray-900 border border-gray-800 rounded-xl divide-y divide-gray-800">
              {SURGE_THEMES.map(({ label, count, delta, color }) => (
                <div key={label} className="flex items-center justify-between px-4 py-2.5">
                  <span className="text-sm text-gray-300">{label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-600">{count}</span>
                    <span className={`text-xs font-bold ${color}`}>{delta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* New companies */}
          <div>
            <h2 className="text-sm font-semibold text-white flex items-center gap-2 mb-3">
              <Building2 className="w-4 h-4 text-blue-400" /> New Participants
            </h2>
            <div className="bg-gray-900 border border-gray-800 rounded-xl divide-y divide-gray-800">
              {NEW_COMPANIES.map(({ name, type, region, theme }) => (
                <div key={name} className="px-4 py-2.5">
                  <div className="flex items-center justify-between mb-0.5">
                    <span className="text-sm font-medium text-white">{name}</span>
                    <span className="text-xs text-gray-500">{region}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-600">{type}</span>
                    <span className="text-gray-700">·</span>
                    <span className="text-xs text-indigo-400">#{theme}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Source health alert */}
          <div className="bg-yellow-900/10 border border-yellow-800/30 rounded-xl p-4 flex gap-3">
            <AlertCircle className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-yellow-400 mb-0.5">1 Source Error</p>
              <p className="text-xs text-gray-500">Visa Newsroom timeout · Check admin</p>
              <Link href="/admin" className="text-xs text-yellow-400 hover:text-yellow-300 mt-1 inline-block">View admin →</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Opportunity map preview */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Globe className="w-4 h-4 text-purple-400" /> Hottest Opportunities
          </h2>
          <Link href="/opportunities" className="text-xs text-gray-500 hover:text-gray-300 flex items-center gap-1">
            Full map <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {topOpportunities.map(card => (
            <OpportunityCard key={card.theme} card={card} />
          ))}
        </div>
      </div>
    </div>
  )
}
