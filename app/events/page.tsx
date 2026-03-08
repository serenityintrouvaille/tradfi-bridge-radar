'use client'
import { useState, useMemo } from 'react'
import { Search, Filter, X } from 'lucide-react'
import { clsx } from 'clsx'
import EventCard from '@/components/EventCard'
import { MOCK_EVENTS } from '@/lib/mock-data'
import { EVENT_TYPE_LABELS, THEME_LABELS, EventType, Theme } from '@/lib/types'

const REGIONS = ['US', 'EU', 'APAC', 'LATAM', 'MEA', 'Global']
const IMPORTANCE_OPTIONS = [
  { label: 'All', value: 0 },
  { label: '7+ High', value: 7 },
  { label: '9+ Critical', value: 9 },
]

export default function EventsPage() {
  const [query, setQuery] = useState('')
  const [eventType, setEventType] = useState<string>('')
  const [theme, setTheme] = useState<string>('')
  const [region, setRegion] = useState<string>('')
  const [minImportance, setMinImportance] = useState(0)
  const [saved, setSaved] = useState<Set<string>>(new Set())

  const filtered = useMemo(() => {
    return MOCK_EVENTS.filter(e => {
      if (query) {
        const q = query.toLowerCase()
        const titleMatch = e.articles?.title?.toLowerCase().includes(q)
        const companyMatch = e.event_companies?.some(ec => ec.companies.name.toLowerCase().includes(q))
        if (!titleMatch && !companyMatch) return false
      }
      if (eventType && e.event_type !== eventType) return false
      if (theme && !e.event_themes?.some(et => et.theme === theme)) return false
      if (region && !e.region.includes(region)) return false
      if (e.importance_score < minImportance) return false
      return true
    })
  }, [query, eventType, theme, region, minImportance])

  const hasFilters = query || eventType || theme || region || minImportance > 0

  const clearFilters = () => {
    setQuery('')
    setEventType('')
    setTheme('')
    setRegion('')
    setMinImportance(0)
  }

  const toggleSave = (id: string) => {
    setSaved(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">Latest Events</h1>
        <span className="text-sm text-gray-500">{filtered.length} events</span>
      </div>

      {/* Filters */}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search events, companies..."
            className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
          />
        </div>

        {/* Filter rows */}
        <div className="flex flex-wrap gap-2">
          {/* Event type */}
          <select
            value={eventType}
            onChange={e => setEventType(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Types</option>
            {Object.entries(EVENT_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>

          {/* Theme */}
          <select
            value={theme}
            onChange={e => setTheme(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Themes</option>
            {Object.entries(THEME_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>

          {/* Region */}
          <select
            value={region}
            onChange={e => setRegion(e.target.value)}
            className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-indigo-500"
          >
            <option value="">All Regions</option>
            {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
          </select>

          {/* Importance */}
          <div className="flex items-center gap-1">
            {IMPORTANCE_OPTIONS.map(opt => (
              <button
                key={opt.value}
                onClick={() => setMinImportance(opt.value)}
                className={clsx('text-xs px-3 py-1.5 rounded-lg border transition-colors',
                  minImportance === opt.value
                    ? 'bg-indigo-900/50 border-indigo-700 text-indigo-300'
                    : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {hasFilters && (
            <button onClick={clearFilters} className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-300 px-2 py-1.5 transition-colors">
              <X className="w-3 h-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-600">
          <Filter className="w-8 h-8 mx-auto mb-3 opacity-40" />
          <p className="text-sm">No events match your filters</p>
          <button onClick={clearFilters} className="text-xs text-indigo-400 mt-2 hover:text-indigo-300">Clear filters</button>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(event => (
            <EventCard
              key={event.id}
              event={event}
              saved={saved.has(event.id)}
              onSave={toggleSave}
            />
          ))}
        </div>
      )}
    </div>
  )
}
