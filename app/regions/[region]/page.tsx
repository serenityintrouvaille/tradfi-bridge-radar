'use client'
import { use } from 'react'
import Link from 'next/link'
import { ArrowLeft, Globe } from 'lucide-react'
import { MOCK_EVENTS } from '@/lib/mock-data'
import EventCard from '@/components/EventCard'

const REGION_META: Record<string, { name: string; emoji: string; description: string }> = {
  us: { name: 'United States', emoji: '🇺🇸', description: 'SEC, OCC, CFTC regulation. Stablecoin legislation pending.' },
  eu: { name: 'European Union', emoji: '🇪🇺', description: 'MiCA framework in force. Strong tokenization pilots.' },
  apac: { name: 'Asia-Pacific', emoji: '🌏', description: 'Singapore MAS, Hong Kong SFC, Japan FSA leading licensing.' },
  global: { name: 'Global', emoji: '🌐', description: 'Cross-border collaborations across multiple jurisdictions.' },
  latam: { name: 'Latin America', emoji: '🌎', description: 'Stablecoin remittance corridors. Brazil, Mexico leading.' },
  mea: { name: 'Middle East & Africa', emoji: '🌍', description: 'UAE VARA, Bahrain leading. CBDC experiments.' },
}

export default function RegionDetailPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = use(params)
  const meta = REGION_META[region.toLowerCase()] ?? { name: region.toUpperCase(), emoji: '🌐', description: '' }

  const events = MOCK_EVENTS.filter(e =>
    e.region.some(r => r.toLowerCase() === region.toLowerCase())
  )

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Link href="/regions" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300">
        <ArrowLeft className="w-4 h-4" /> Back to Regions
      </Link>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <span className="text-4xl">{meta.emoji}</span>
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">{meta.name}</h1>
            <p className="text-sm text-gray-400">{meta.description}</p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-800 flex items-center gap-2 text-xs text-gray-500">
          <Globe className="w-3.5 h-3.5 text-indigo-400" />
          {events.length} events tracked in this region
        </div>
      </div>

      <div>
        <h2 className="text-sm font-semibold text-white mb-3">Recent Events</h2>
        {events.length === 0 ? (
          <div className="text-center py-10 text-gray-600 text-sm bg-gray-900 border border-gray-800 rounded-xl">
            No events found for this region
          </div>
        ) : (
          <div className="space-y-3">
            {events.map(e => <EventCard key={e.id} event={e} />)}
          </div>
        )}
      </div>
    </div>
  )
}
