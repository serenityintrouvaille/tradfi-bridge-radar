'use client'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { Bookmark, ExternalLink, TrendingUp, Lightbulb } from 'lucide-react'
import { clsx } from 'clsx'
import { Event, EVENT_TYPE_LABELS, EVENT_TYPE_COLORS, THEME_LABELS, COMPANY_TYPE_COLORS } from '@/lib/types'

interface EventCardProps {
  event: Event
  saved?: boolean
  onSave?: (id: string) => void
  compact?: boolean
}

export default function EventCard({ event, saved, onSave, compact }: EventCardProps) {
  const article = event.articles
  const source = article?.sources
  const companies = event.event_companies?.map(ec => ec.companies) ?? []
  const themes = event.event_themes?.map(et => et.theme) ?? []
  const publishedAt = article?.published_at ? new Date(article.published_at) : new Date(event.created_at)

  const importanceColor = event.importance_score >= 9 ? 'text-red-400' : event.importance_score >= 7 ? 'text-orange-400' : 'text-yellow-400'

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-600 transition-all group">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className={clsx('text-xs px-2 py-0.5 rounded-full font-medium', EVENT_TYPE_COLORS[event.event_type] ?? 'bg-gray-700 text-gray-300')}>
              {EVENT_TYPE_LABELS[event.event_type] ?? event.event_type}
            </span>
            <span className={clsx('text-xs font-bold flex items-center gap-0.5', importanceColor)}>
              <TrendingUp className="w-3 h-3" />
              {event.importance_score.toFixed(1)}
            </span>
            {source && (
              <span className="text-xs text-gray-500">{source.name}</span>
            )}
            <span className="text-xs text-gray-600">
              {formatDistanceToNow(publishedAt, { addSuffix: true })}
            </span>
          </div>
          <Link href={`/events/${event.id}`}>
            <h3 className="text-sm font-semibold text-white leading-snug group-hover:text-indigo-400 transition-colors line-clamp-2">
              {article?.title ?? 'Untitled Event'}
            </h3>
          </Link>
        </div>
        <button
          onClick={() => onSave?.(event.id)}
          className={clsx('flex-shrink-0 p-1.5 rounded-lg transition-colors', saved ? 'text-indigo-400 bg-indigo-900/30' : 'text-gray-600 hover:text-gray-300 hover:bg-gray-800')}
        >
          <Bookmark className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Summary */}
      {article?.summary && !compact && (
        <p className="text-xs text-gray-400 leading-relaxed mb-3 line-clamp-2">{article.summary}</p>
      )}

      {/* Business Opportunity hint */}
      {event.business_opportunity && !compact && (
        <div className="bg-indigo-950/40 border border-indigo-800/30 rounded-lg p-2.5 mb-3 flex gap-2">
          <Lightbulb className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-indigo-300 leading-relaxed line-clamp-2">{event.business_opportunity}</p>
        </div>
      )}

      {/* Companies */}
      {companies.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-2">
          {companies.slice(0, 4).map(c => (
            <Link key={c.id} href={`/companies/${c.slug}`}>
              <span className={clsx('text-xs px-2 py-0.5 rounded-md font-medium cursor-pointer hover:opacity-80', COMPANY_TYPE_COLORS[c.company_type] ?? 'bg-gray-700 text-gray-300')}>
                {c.name}
              </span>
            </Link>
          ))}
          {companies.length > 4 && <span className="text-xs text-gray-500">+{companies.length - 4}</span>}
        </div>
      )}

      {/* Themes + regions */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1">
          {themes.slice(0, 3).map(t => (
            <span key={t} className="text-xs text-gray-500 bg-gray-800 px-1.5 py-0.5 rounded">
              #{t}
            </span>
          ))}
          {event.region?.slice(0, 2).map(r => (
            <span key={r} className="text-xs text-gray-600 bg-gray-800/50 px-1.5 py-0.5 rounded">
              {r}
            </span>
          ))}
        </div>
        {article?.url && (
          <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-400 transition-colors flex-shrink-0">
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  )
}
