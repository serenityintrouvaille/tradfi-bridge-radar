import Link from 'next/link'
import { TrendingUp, Building2, Zap, ArrowUpRight } from 'lucide-react'
import { OpportunityCard as OpportunityCardType } from '@/lib/types'

interface OpportunityCardProps {
  card: OpportunityCardType
}

export default function OpportunityCard({ card }: OpportunityCardProps) {
  const isHot = card.growthRate >= 100

  return (
    <Link href={`/themes/${card.theme}`}>
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-indigo-700/50 transition-all cursor-pointer group h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded-full">#{card.theme}</span>
              {isHot && (
                <span className="text-xs bg-red-900/40 text-red-400 border border-red-800/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Zap className="w-2.5 h-2.5" /> Hot
                </span>
              )}
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-indigo-400 transition-colors">{card.label}</h3>
          </div>
          <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-indigo-400 transition-colors flex-shrink-0" />
        </div>

        <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-1">{card.description}</p>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center">
            <p className="text-lg font-bold text-white">{card.recentCount}</p>
            <p className="text-[10px] text-gray-500">30d events</p>
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-white">{card.companyCount}</p>
            <p className="text-[10px] text-gray-500">companies</p>
          </div>
          <div className="text-center">
            <p className={`text-lg font-bold ${card.growthRate >= 100 ? 'text-red-400' : 'text-green-400'}`}>+{card.growthRate}%</p>
            <p className="text-[10px] text-gray-500">growth</p>
          </div>
        </div>

        {/* Opportunity hint */}
        <div className="border-t border-gray-800 pt-3">
          <p className="text-[11px] text-indigo-300 leading-relaxed">
            <span className="font-semibold text-indigo-400">Opportunity: </span>
            {card.opportunity}
          </p>
        </div>
      </div>
    </Link>
  )
}
