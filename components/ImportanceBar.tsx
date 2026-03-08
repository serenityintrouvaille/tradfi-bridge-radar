import { clsx } from 'clsx'

interface ImportanceBarProps {
  score: number
  showLabel?: boolean
}

export default function ImportanceBar({ score, showLabel }: ImportanceBarProps) {
  const pct = Math.min(100, (score / 10) * 100)
  const color = score >= 9 ? 'bg-red-500' : score >= 7 ? 'bg-orange-500' : score >= 5 ? 'bg-yellow-500' : 'bg-gray-600'

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div className={clsx('h-full rounded-full transition-all', color)} style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <span className="text-xs text-gray-400 w-7 text-right">{score.toFixed(1)}</span>}
    </div>
  )
}
