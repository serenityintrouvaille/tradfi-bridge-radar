'use client'
import { useState } from 'react'
import { Shield, RefreshCw, AlertTriangle, CheckCircle, XCircle, Clock, Database, Zap, Eye, EyeOff, Play } from 'lucide-react'
import { formatDistanceToNow, format } from 'date-fns'
import { clsx } from 'clsx'
import { MOCK_SOURCES } from '@/lib/mock-data'
import SourceHealthBadge from '@/components/SourceHealthBadge'

export default function AdminPage() {
  const [sources, setSources] = useState(MOCK_SOURCES)
  const [isRunning, setIsRunning] = useState<string | null>(null)
  const [tab, setTab] = useState<'sources' | 'logs' | 'queue'>('sources')

  const healthySources = sources.filter(s => s.health_status === 'healthy').length
  const errorSources = sources.filter(s => s.health_status === 'error').length
  const activeSources = sources.filter(s => s.is_active).length

  const toggleSource = (id: string) => {
    setSources(prev => prev.map(s => s.id === id ? { ...s, is_active: !s.is_active } : s))
  }

  const triggerFetch = (id: string) => {
    setIsRunning(id)
    setTimeout(() => {
      setSources(prev => prev.map(s => s.id === id
        ? { ...s, last_fetched_at: new Date().toISOString(), health_status: 'healthy', error_message: null }
        : s
      ))
      setIsRunning(null)
    }, 2000)
  }

  const MOCK_LOGS = [
    { id: 'l1', source_name: 'CoinDesk', status: 'success', articles_found: 12, articles_new: 3, created_at: new Date(Date.now() - 60000 * 5).toISOString() },
    { id: 'l2', source_name: 'The Block', status: 'success', articles_found: 8, articles_new: 2, created_at: new Date(Date.now() - 60000 * 8).toISOString() },
    { id: 'l3', source_name: 'Visa Newsroom', status: 'error', articles_found: 0, articles_new: 0, created_at: new Date(Date.now() - 60000 * 12).toISOString() },
    { id: 'l4', source_name: 'Decrypt', status: 'success', articles_found: 15, articles_new: 5, created_at: new Date(Date.now() - 60000 * 15).toISOString() },
    { id: 'l5', source_name: 'Messari', status: 'success', articles_found: 6, articles_new: 1, created_at: new Date(Date.now() - 60000 * 20).toISOString() },
    { id: 'l6', source_name: 'MAS News', status: 'success', articles_found: 2, articles_new: 0, created_at: new Date(Date.now() - 60000 * 30).toISOString() },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-400" /> Admin Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">Source health, ingestion logs, and pipeline control</p>
        </div>
        <button
          onClick={() => sources.forEach(s => s.is_active && triggerFetch(s.id))}
          className="flex items-center gap-2 text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" /> Run All Sources
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total Sources', value: sources.length, icon: Database, color: 'text-blue-400' },
          { label: 'Active', value: activeSources, icon: Zap, color: 'text-green-400' },
          { label: 'Healthy', value: healthySources, icon: CheckCircle, color: 'text-green-400' },
          { label: 'Errors', value: errorSources, icon: XCircle, color: 'text-red-400' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Icon className={clsx('w-4 h-4', color)} />
              <span className="text-xs text-gray-500">{label}</span>
            </div>
            <p className="text-2xl font-bold text-white">{value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-gray-800">
        {(['sources', 'logs', 'queue'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx('px-4 py-2 text-sm capitalize border-b-2 transition-colors -mb-px',
              tab === t ? 'border-indigo-500 text-indigo-400' : 'border-transparent text-gray-500 hover:text-gray-300'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Sources tab */}
      {tab === 'sources' && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-xs text-gray-500">
                  <th className="text-left px-4 py-3">Source</th>
                  <th className="text-left px-4 py-3">Type</th>
                  <th className="text-left px-4 py-3">Parser</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3">Last Fetch</th>
                  <th className="text-left px-4 py-3">Interval</th>
                  <th className="text-right px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {sources.map(source => (
                  <tr key={source.id} className={clsx('hover:bg-gray-800/30 transition-colors', !source.is_active && 'opacity-50')}>
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium text-white">{source.name}</p>
                        {source.error_message && (
                          <p className="text-xs text-red-400 mt-0.5 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> {source.error_message}
                          </p>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-gray-400 capitalize">{source.source_type}</span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs bg-gray-800 text-gray-400 px-2 py-0.5 rounded">{source.parser_type}</span>
                    </td>
                    <td className="px-4 py-3">
                      <SourceHealthBadge status={source.health_status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      {source.last_fetched_at
                        ? formatDistanceToNow(new Date(source.last_fetched_at), { addSuffix: true })
                        : 'Never'
                      }
                    </td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      <Clock className="w-3 h-3 inline mr-1" />{source.refresh_minutes}m
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => triggerFetch(source.id)}
                          disabled={isRunning === source.id || !source.is_active}
                          className="p-1.5 text-gray-500 hover:text-indigo-400 disabled:opacity-40 transition-colors"
                          title="Run now"
                        >
                          <RefreshCw className={clsx('w-3.5 h-3.5', isRunning === source.id && 'animate-spin')} />
                        </button>
                        <button
                          onClick={() => toggleSource(source.id)}
                          className="p-1.5 text-gray-500 hover:text-gray-300 transition-colors"
                          title={source.is_active ? 'Disable' : 'Enable'}
                        >
                          {source.is_active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Logs tab */}
      {tab === 'logs' && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-xs text-gray-500">
                  <th className="text-left px-4 py-3">Source</th>
                  <th className="text-left px-4 py-3">Status</th>
                  <th className="text-left px-4 py-3">Found</th>
                  <th className="text-left px-4 py-3">New</th>
                  <th className="text-left px-4 py-3">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {MOCK_LOGS.map(log => (
                  <tr key={log.id} className="hover:bg-gray-800/30">
                    <td className="px-4 py-3 font-medium text-white">{log.source_name}</td>
                    <td className="px-4 py-3">
                      <span className={clsx('text-xs px-2 py-0.5 rounded-full',
                        log.status === 'success' ? 'bg-green-900/30 text-green-400 border border-green-800/30' : 'bg-red-900/30 text-red-400 border border-red-800/30'
                      )}>
                        {log.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400">{log.articles_found}</td>
                    <td className="px-4 py-3 text-indigo-400 font-medium">{log.articles_new}</td>
                    <td className="px-4 py-3 text-xs text-gray-500">
                      {format(new Date(log.created_at), 'HH:mm:ss')} · {formatDistanceToNow(new Date(log.created_at), { addSuffix: true })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Queue tab */}
      {tab === 'queue' && (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
          <Play className="w-8 h-8 text-gray-700 mx-auto mb-3" />
          <p className="text-sm text-gray-500">Review queue for low-confidence events</p>
          <p className="text-xs text-gray-600 mt-1">Events with AI confidence &lt; 0.6 appear here for manual review</p>
          <div className="mt-4 bg-gray-800/50 rounded-lg p-4 text-left">
            <p className="text-xs text-gray-400 font-medium mb-2">0 items in review queue</p>
            <p className="text-xs text-gray-600">All recent events passed confidence threshold. Good coverage!</p>
          </div>
        </div>
      )}
    </div>
  )
}
