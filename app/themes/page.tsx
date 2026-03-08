import Link from 'next/link'
import { Tag, TrendingUp, ArrowRight } from 'lucide-react'
import { THEME_LABELS } from '@/lib/types'
import { MOCK_OPPORTUNITY_CARDS } from '@/lib/mock-data'

// Merge theme data
const THEME_DATA = Object.entries(THEME_LABELS).map(([key, label]) => {
  const card = MOCK_OPPORTUNITY_CARDS.find(c => c.theme === key)
  return {
    key,
    label,
    count: card?.recentCount ?? Math.floor(Math.random() * 20 + 2),
    companies: card?.companyCount ?? Math.floor(Math.random() * 15 + 2),
    growth: card?.growthRate ?? Math.floor(Math.random() * 60 + 5),
    opportunity: card?.opportunity ?? 'Emerging infrastructure and tooling opportunities',
  }
}).sort((a, b) => b.count - a.count)

export default function ThemesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Themes</h1>
        <p className="text-sm text-gray-500">All tracked collaboration themes across the TradFi-Crypto landscape</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {THEME_DATA.map(theme => (
          <Link key={theme.key} href={`/themes/${theme.key}`}>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-600 transition-all cursor-pointer group h-full">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs text-gray-500 mb-1 block">#{theme.key}</span>
                  <h3 className="font-semibold text-white group-hover:text-indigo-400 transition-colors">{theme.label}</h3>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-700 group-hover:text-indigo-400 transition-colors" />
              </div>

              <p className="text-xs text-gray-500 mb-4 line-clamp-2">{theme.opportunity}</p>

              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-1 text-gray-400">
                  <Tag className="w-3 h-3" />
                  <span>{theme.count} events</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400">
                  <span>{theme.companies} companies</span>
                </div>
                <div className={`flex items-center gap-1 ml-auto font-bold ${theme.growth >= 100 ? 'text-red-400' : theme.growth >= 50 ? 'text-yellow-400' : 'text-green-400'}`}>
                  <TrendingUp className="w-3 h-3" />
                  +{theme.growth}%
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
