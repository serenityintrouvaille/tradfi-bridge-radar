import { clsx } from 'clsx'

interface SourceHealthBadgeProps {
  status: string
}

const STATUS_CONFIG = {
  healthy: { label: 'Healthy', color: 'text-green-400 bg-green-900/20 border-green-800/30' },
  error: { label: 'Error', color: 'text-red-400 bg-red-900/20 border-red-800/30' },
  timeout: { label: 'Timeout', color: 'text-yellow-400 bg-yellow-900/20 border-yellow-800/30' },
  unknown: { label: 'Unknown', color: 'text-gray-400 bg-gray-800/20 border-gray-700/30' },
}

export default function SourceHealthBadge({ status }: SourceHealthBadgeProps) {
  const config = STATUS_CONFIG[status as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.unknown
  return (
    <span className={clsx('text-xs px-2 py-0.5 rounded-full border font-medium', config.color)}>
      {config.label}
    </span>
  )
}
