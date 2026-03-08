'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Search, Building2, ArrowRight, Globe } from 'lucide-react'
import { clsx } from 'clsx'
import { MOCK_COMPANIES } from '@/lib/mock-data'
import { COMPANY_TYPE_COLORS } from '@/lib/types'

const COMPANY_TYPES = ['bank', 'exchange', 'payment', 'infra', 'regulator', 'issuer', 'fintech', 'other']

// Mock event counts per company
const EVENT_COUNTS: Record<string, number> = {
  '1': 12, '2': 18, '3': 9, '4': 7, '5': 15,
  '6': 11, '7': 8, '8': 14, '9': 10, '10': 5,
}

export default function CompaniesPage() {
  const [query, setQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState('')

  const filtered = useMemo(() => {
    return MOCK_COMPANIES.filter(c => {
      if (query && !c.name.toLowerCase().includes(query.toLowerCase())) return false
      if (typeFilter && c.company_type !== typeFilter) return false
      return true
    }).sort((a, b) => (EVENT_COUNTS[b.id] ?? 0) - (EVENT_COUNTS[a.id] ?? 0))
  }, [query, typeFilter])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Companies</h1>
        <span className="text-sm text-gray-500">{filtered.length} companies</span>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search companies..."
            className="w-full bg-gray-900 border border-gray-800 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => setTypeFilter('')}
            className={clsx('text-xs px-3 py-1.5 rounded-lg border transition-colors',
              typeFilter === '' ? 'bg-indigo-900/50 border-indigo-700 text-indigo-300' : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600'
            )}
          >All</button>
          {COMPANY_TYPES.map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t === typeFilter ? '' : t)}
              className={clsx('text-xs px-3 py-1.5 rounded-lg border transition-colors capitalize',
                typeFilter === t ? 'bg-indigo-900/50 border-indigo-700 text-indigo-300' : 'bg-gray-900 border-gray-800 text-gray-400 hover:border-gray-600'
              )}
            >{t}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(company => (
          <Link key={company.id} href={`/companies/${company.slug}`}>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-600 transition-all cursor-pointer group">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-gray-500" />
                </div>
                <ArrowRight className="w-4 h-4 text-gray-700 group-hover:text-gray-400 transition-colors" />
              </div>
              <h3 className="font-semibold text-white mb-1 group-hover:text-indigo-400 transition-colors">{company.name}</h3>
              <div className="flex items-center gap-2 mb-3">
                <span className={clsx('text-xs px-2 py-0.5 rounded-md font-medium capitalize', COMPANY_TYPE_COLORS[company.company_type])}>
                  {company.company_type}
                </span>
                {company.region && (
                  <span className="text-xs text-gray-500 flex items-center gap-0.5">
                    <Globe className="w-3 h-3" />{company.region}
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between text-xs text-gray-600">
                <span>{EVENT_COUNTS[company.id] ?? 0} events (90d)</span>
                <span className="text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity">View profile →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
