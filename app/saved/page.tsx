'use client'
import { useState } from 'react'
import { Bookmark, Trash2 } from 'lucide-react'
import EventCard from '@/components/EventCard'
import { MOCK_EVENTS } from '@/lib/mock-data'

// In production this would use localStorage or Supabase saved_items
export default function SavedPage() {
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set(['e1', 'e3']))

  const savedEvents = MOCK_EVENTS.filter(e => savedIds.has(e.id))

  const toggleSave = (id: string) => {
    setSavedIds(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const clearAll = () => setSavedIds(new Set())

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-indigo-400" /> Saved Events
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">{savedEvents.length} events saved</p>
        </div>
        {savedEvents.length > 0 && (
          <button
            onClick={clearAll}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-400 border border-gray-800 hover:border-red-800/50 px-3 py-1.5 rounded-lg transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear all
          </button>
        )}
      </div>

      {savedEvents.length === 0 ? (
        <div className="text-center py-20 text-gray-600">
          <Bookmark className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="text-sm font-medium">No saved events yet</p>
          <p className="text-xs mt-1">Click the bookmark icon on any event card to save it here</p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              saved={savedIds.has(event.id)}
              onSave={toggleSave}
            />
          ))}
        </div>
      )}
    </div>
  )
}
