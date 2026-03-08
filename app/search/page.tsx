'use client'
import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import EventCard from '@/components/EventCard'
import { MOCK_EVENTS, MOCK_COMPANIES } from '@/lib/mock-data'
import Link from 'next/link'
import { COMPANY_TYPE_COLORS } from '@/lib/types'
import { clsx } from 'clsx'

export default function SearchPage() {
  const [query, setQuery] = useState('')

  const eventResults = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return MOCK_EVENTS.filter(e =>
      e.articles?.title?.toLowerCase().includes(q) ||
      e.event_companies?.some(ec => ec.companies.name.toLowerCase().includes(q)) ||
      e.event_themes?.some(et => et.theme.toLowerCase().includes(q)) ||
      e.why_it_matters?.toLowerCase().includes(q)
    )
  }, [query])

  const companyResults = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase()
    return MOCK_COMPANIES.filter(c => c.name.toLowerCase().includes(q) || c.company_type.includes(q))
  }, [query])

  const hasResults = eventResults.length > 0 || companyResults.length > 0

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <h1 className="text-xl font-bold text-white">Search</h1>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
        <input
          autoFocus
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search events, companies, themes..."
          className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-12 pr-4 py-3.5 text-base text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>

      {!query.trim() && (
        <div className="text-center py-12 text-gray-600">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm">Type to search events, companies, or themes</p>
        </div>
      )}

      {query.trim() && !hasResults && (
        <div className="text-center py-12 text-gray-600">
          <p className="text-sm">No results for &quot;{query}&quot;</p>
        </div>
      )}

      {companyResults.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Companies ({companyResults.length})</h2>
          <div className="flex flex-wrap gap-2">
            {companyResults.map(c => (
              <Link key={c.id} href={`/companies/${c.slug}`}>
                <div className="flex items-center gap-2 bg-gray-900 border border-gray-800 hover:border-gray-600 rounded-lg px-3 py-2 transition-colors cursor-pointer">
                  <span className="text-sm text-white">{c.name}</span>
                  <span className={clsx('text-xs px-1.5 py-0.5 rounded capitalize', COMPANY_TYPE_COLORS[c.company_type])}>{c.company_type}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {eventResults.length > 0 && (
        <div>
          <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Events ({eventResults.length})</h2>
          <div className="space-y-3">
            {eventResults.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        </div>
      )}
    </div>
  )
}
