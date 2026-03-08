'use client'
import { use, useState } from 'react'
import Link from 'next/link'
import { formatDistanceToNow, format } from 'date-fns'
import { ArrowLeft, ExternalLink, Bookmark, AlertTriangle, Lightbulb, Building2, Tag, Globe } from 'lucide-react'
import { clsx } from 'clsx'
import { MOCK_EVENTS } from '@/lib/mock-data'
import { EVENT_TYPE_LABELS, EVENT_TYPE_COLORS, THEME_LABELS, COMPANY_TYPE_COLORS } from '@/lib/types'
import CompanyBadge from '@/components/CompanyBadge'
import ImportanceBar from '@/components/ImportanceBar'
import EventCard from '@/components/EventCard'

export default function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [saved, setSaved] = useState(false)

  const event = MOCK_EVENTS.find(e => e.id === id)
  const related = MOCK_EVENTS.filter(e => e.id !== id).slice(0, 3)

  if (!event) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 text-sm">Event not found</p>
        <Link href="/events" className="text-indigo-400 text-sm mt-2 inline-block hover:text-indigo-300">← Back to events</Link>
      </div>
    )
  }

  const article = event.articles
  const companies = event.event_companies?.map(ec => ({ ...ec.companies, role: ec.role })) ?? []
  const themes = event.event_themes?.map(et => et.theme) ?? []
  const publishedAt = article?.published_at ? new Date(article.published_at) : new Date(event.created_at)

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back */}
      <Link href="/events" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Events
      </Link>

      {/* Header */}
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex flex-wrap gap-2">
            <span className={clsx('text-xs px-2.5 py-1 rounded-full font-medium', EVENT_TYPE_COLORS[event.event_type] ?? 'bg-gray-700 text-gray-300')}>
              {EVENT_TYPE_LABELS[event.event_type] ?? event.event_type}
            </span>
            {event.region.map(r => (
              <span key={r} className="text-xs bg-gray-800 text-gray-400 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Globe className="w-3 h-3" />{r}
              </span>
            ))}
            {article?.sources && (
              <span className="text-xs bg-gray-800 text-gray-400 px-2.5 py-1 rounded-full">{article.sources.name}</span>
            )}
          </div>
          <button
            onClick={() => setSaved(!saved)}
            className={clsx('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs border transition-colors', saved ? 'bg-indigo-900/30 border-indigo-700 text-indigo-400' : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600')}
          >
            <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
            {saved ? 'Saved' : 'Save'}
          </button>
        </div>

        <h1 className="text-xl font-bold text-white leading-snug mb-3">{article?.title}</h1>

        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
          {article?.author && <span>By {article.author}</span>}
          <span>{format(publishedAt, 'MMM d, yyyy · HH:mm')}</span>
          <span>{formatDistanceToNow(publishedAt, { addSuffix: true })}</span>
        </div>

        {/* Importance */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs text-gray-500 w-28">Importance Score</span>
          <div className="flex-1">
            <ImportanceBar score={event.importance_score} showLabel />
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-gray-500 w-28">AI Confidence</span>
          <div className="flex-1">
            <ImportanceBar score={event.confidence * 10} showLabel />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {/* Summary */}
          {article?.summary && (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">Summary</h2>
              <p className="text-sm text-gray-200 leading-relaxed">{article.summary}</p>
            </div>
          )}

          {/* Why it matters */}
          {event.why_it_matters && (
            <div className="bg-amber-950/20 border border-amber-800/30 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-amber-400 mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> Why It Matters
              </h2>
              <p className="text-sm text-gray-200 leading-relaxed">{event.why_it_matters}</p>
            </div>
          )}

          {/* Business opportunity */}
          {event.business_opportunity && (
            <div className="bg-indigo-950/30 border border-indigo-800/30 rounded-xl p-5">
              <h2 className="text-sm font-semibold text-indigo-400 mb-2 flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> Potential Business Opportunity
              </h2>
              <p className="text-sm text-gray-200 leading-relaxed">{event.business_opportunity}</p>
            </div>
          )}

          {/* Original source */}
          {article?.url && (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="flex items-center gap-2 text-sm text-gray-400 hover:text-white bg-gray-900 border border-gray-800 hover:border-gray-600 rounded-xl p-4 transition-all"
            >
              <ExternalLink className="w-4 h-4 flex-shrink-0" />
              <span className="truncate">View original source: {article.url}</span>
            </a>
          )}
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Companies */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h2 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5" /> Companies Involved
            </h2>
            <div className="space-y-2">
              {companies.map(c => (
                <CompanyBadge key={c.id} company={c} role={c.role} size="md" />
              ))}
            </div>
          </div>

          {/* Themes */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <h2 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" /> Themes
            </h2>
            <div className="flex flex-wrap gap-2">
              {themes.map(t => (
                <Link key={t} href={`/themes/${t}`}>
                  <span className="text-xs bg-gray-800 text-gray-300 hover:bg-gray-700 px-2.5 py-1 rounded-full transition-colors cursor-pointer">
                    #{THEME_LABELS[t] ?? t}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Regions */}
          {event.region.length > 0 && (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h2 className="text-xs font-semibold text-gray-400 mb-3 uppercase tracking-wide flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> Regions
              </h2>
              <div className="flex flex-wrap gap-2">
                {event.region.map(r => (
                  <Link key={r} href={`/regions/${r.toLowerCase()}`}>
                    <span className="text-xs bg-gray-800 text-gray-300 hover:bg-gray-700 px-2.5 py-1 rounded-full transition-colors cursor-pointer">{r}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Related events */}
      {related.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-400 mb-3">Similar Events</h2>
          <div className="space-y-3">
            {related.map(e => <EventCard key={e.id} event={e} compact />)}
          </div>
        </div>
      )}
    </div>
  )
}
