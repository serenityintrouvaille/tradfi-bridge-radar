import Link from 'next/link'
import { Globe, TrendingUp, ArrowRight } from 'lucide-react'
import { MOCK_EVENTS } from '@/lib/mock-data'

const REGIONS = [
  { code: 'US', name: 'United States', emoji: '🇺🇸', description: 'World\'s largest crypto market. SEC, OCC, CFTC regulation. Stablecoin legislation ongoing.' },
  { code: 'EU', name: 'European Union', emoji: '🇪🇺', description: 'MiCA framework in force. Largest regulated stablecoin market. Strong tokenization pilots.' },
  { code: 'APAC', name: 'Asia-Pacific', emoji: '🌏', description: 'Singapore MAS, Hong Kong SFC, Japan FSA leading licensing. Biggest institutional pilot volume.' },
  { code: 'Global', name: 'Global', emoji: '🌐', description: 'Cross-border collaborations affecting multiple jurisdictions simultaneously.' },
  { code: 'LATAM', name: 'Latin America', emoji: '🌎', description: 'Crypto adoption leader. Stablecoin remittance corridors. Brazil, Mexico leading regulation.' },
  { code: 'MEA', name: 'Middle East & Africa', emoji: '🌍', description: 'UAE VARA, Bahrain leading. CBDC experiments. Growing crypto sovereign wealth integration.' },
]

export default function RegionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-white mb-1">Regions</h1>
        <p className="text-sm text-gray-500">Track TradFi-Crypto deal flow by geography</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {REGIONS.map(region => {
          const count = MOCK_EVENTS.filter(e => e.region.includes(region.code)).length
          return (
            <Link key={region.code} href={`/regions/${region.code.toLowerCase()}`}>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-gray-600 transition-all cursor-pointer group h-full flex flex-col">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <span className="text-3xl mb-2 block">{region.emoji}</span>
                    <h3 className="font-bold text-white group-hover:text-indigo-400 transition-colors">{region.name}</h3>
                    <span className="text-xs text-gray-500">{region.code}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-700 group-hover:text-indigo-400 transition-colors" />
                </div>
                <p className="text-xs text-gray-500 leading-relaxed flex-1 mb-4">{region.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-600 border-t border-gray-800 pt-3">
                  <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{count} events tracked</span>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
