'use client'
import { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, Building2, Globe, ExternalLink, Tag, Clock } from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'
import { clsx } from 'clsx'
import { MOCK_COMPANIES, MOCK_EVENTS } from '@/lib/mock-data'
import { COMPANY_TYPE_COLORS, EVENT_TYPE_LABELS, EVENT_TYPE_COLORS, THEME_LABELS } from '@/lib/types'
import ImportanceBar from '@/components/ImportanceBar'
import EventCard from '@/components/EventCard'

export default function CompanyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const company = MOCK_COMPANIES.find(c => c.slug === slug)

  if (!company) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-sm">Company not found</p>
        <Link href="/companies" className="text-indigo-400 text-sm mt-2 inline-block">← Back to companies</Link>
      </div>
    )
  }

  // Events featuring this company
  const companyEvents = MOCK_EVENTS.filter(e =>
    e.event_companies?.some(ec => ec.companies.slug === slug)
  ).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())

  // Theme breakdown
  const themeCounts: Record<string, number> = {}
  companyEvents.forEach(e => {
    e.event_themes?.forEach(({ theme }) => {
      themeCounts[theme] = (themeCounts[theme] ?? 0) + 1
    })
  })
  const sortedThemes = Object.entries(themeCounts).sort((a, b) => b[1] - a[1]).slice(0, 5)

  // Partner companies
  const partnerMap: Record<string, { count: number; name: string; slug: string; type: string }> = {}
  companyEvents.forEach(e => {
    e.event_companies?.forEach(ec => {
      if (ec.companies.slug !== slug) {
        const key = ec.companies.slug
        partnerMap[key] = partnerMap[key]
          ? { ...partnerMap[key], count: partnerMap[key].count + 1 }
          : { count: 1, name: ec.companies.name, slug: ec.companies.slug, type: ec.companies.company_type }
      }
    })
  })
  const partners = Object.values(partnerMap).sort((a, b) => b.count - a.count).slice(0, 5)

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <Link href="/companies" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Companies
      </Link>

      {/* Company header */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0">
            <Building2 className="w-7 h-7 text-gray-500" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">{company.name}</h1>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={clsx('text-xs px-2.5 py-1 rounded-md font-medium capitalize', COMPANY_TYPE_COLORS[company.company_type])}>
                    {company.company_type}
                  </span>
                  {company.region && (
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Globe className="w-3 h-3" />{company.region}
                    </span>
                  )}
                </div>
              </div>
              {company.website && (
                <a href={company.website} target="_blank" rel="noopener noreferrer nofollow" className="text-xs text-gray-500 hover:text-gray-300 flex items-center gap-1 border border-gray-700 px-3 py-1.5 rounded-lg transition-colors">
                  <ExternalLink className="w-3 h-3" /> Website
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-800">
          {[
            { label: 'Events (90d)', value: companyEvents.length },
            { label: 'Partners', value: Object.keys(partnerMap).length },
            { label: 'Active Themes', value: Object.keys(themeCounts).length },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <p className="text-2xl font-bold text-white">{value}</p>
              <p className="text-xs text-gray-500 mt-0.5">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Timeline */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-indigo-400" /> Event Timeline
          </h2>
          {companyEvents.length === 0 ? (
            <div className="text-center py-10 text-gray-600 text-sm bg-gray-900 border border-gray-800 rounded-xl">
              No events found for this company
            </div>
          ) : (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-gray-800" />
              <div className="space-y-4">
                {companyEvents.map(event => {
                  const date = event.articles?.published_at ? new Date(event.articles.published_at) : new Date(event.created_at)
                  return (
                    <div key={event.id} className="flex gap-4">
                      <div className="relative z-10 flex-shrink-0">
                        <div className={clsx('w-10 h-10 rounded-full border-2 flex items-center justify-center text-xs font-bold',
                          event.importance_score >= 9 ? 'border-red-500 bg-red-900/20 text-red-400' :
                          event.importance_score >= 7 ? 'border-orange-500 bg-orange-900/20 text-orange-400' :
                          'border-gray-700 bg-gray-900 text-gray-500'
                        )}>
                          {event.importance_score.toFixed(0)}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0 pb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={clsx('text-xs px-2 py-0.5 rounded-full', EVENT_TYPE_COLORS[event.event_type] ?? 'bg-gray-700 text-gray-300')}>
                            {EVENT_TYPE_LABELS[event.event_type]}
                          </span>
                          <span className="text-xs text-gray-600">{format(date, 'MMM d, yyyy')}</span>
                        </div>
                        <Link href={`/events/${event.id}`}>
                          <p className="text-sm text-gray-200 hover:text-indigo-400 transition-colors leading-snug cursor-pointer">
                            {event.articles?.title}
                          </p>
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right panel */}
        <div className="space-y-4">
          {/* Focus themes */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h2 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" /> Focus Themes
            </h2>
            <div className="space-y-2">
              {sortedThemes.length === 0 ? (
                <p className="text-xs text-gray-600">No themes found</p>
              ) : sortedThemes.map(([theme, count]) => (
                <div key={theme} className="flex items-center justify-between">
                  <Link href={`/themes/${theme}`}>
                    <span className="text-xs text-gray-300 hover:text-indigo-400 transition-colors cursor-pointer">
                      #{THEME_LABELS[theme] ?? theme}
                    </span>
                  </Link>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1 bg-gray-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(count / companyEvents.length) * 100}%` }} />
                    </div>
                    <span className="text-xs text-gray-600 w-4 text-right">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Partner companies */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h2 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" /> Recent Partners
            </h2>
            {partners.length === 0 ? (
              <p className="text-xs text-gray-600">No partners found</p>
            ) : (
              <div className="space-y-2">
                {partners.map(p => (
                  <Link key={p.slug} href={`/companies/${p.slug}`}>
                    <div className="flex items-center justify-between py-1.5 hover:bg-gray-800/50 rounded px-1 transition-colors cursor-pointer">
                      <span className="text-sm text-gray-300 hover:text-white">{p.name}</span>
                      <div className="flex items-center gap-1.5">
                        <span className={clsx('text-xs px-1.5 py-0.5 rounded capitalize', COMPANY_TYPE_COLORS[p.type])}>{p.type}</span>
                        <span className="text-xs text-gray-600">{p.count}x</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
