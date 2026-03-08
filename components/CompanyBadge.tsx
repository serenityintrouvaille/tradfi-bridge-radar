import Link from 'next/link'
import { Building2 } from 'lucide-react'
import { clsx } from 'clsx'
import { Company, COMPANY_TYPE_COLORS } from '@/lib/types'

interface CompanyBadgeProps {
  company: Company
  role?: string
  size?: 'sm' | 'md'
}

export default function CompanyBadge({ company, role, size = 'sm' }: CompanyBadgeProps) {
  return (
    <Link href={`/companies/${company.slug}`}>
      <div className={clsx(
        'flex items-center gap-1.5 border border-gray-700 rounded-lg bg-gray-800/50 hover:border-gray-500 transition-colors cursor-pointer',
        size === 'sm' ? 'px-2 py-1' : 'px-3 py-2'
      )}>
        <Building2 className={clsx('text-gray-500', size === 'sm' ? 'w-3 h-3' : 'w-4 h-4')} />
        <span className={clsx('font-medium text-white', size === 'sm' ? 'text-xs' : 'text-sm')}>{company.name}</span>
        <span className={clsx('px-1.5 py-0.5 rounded-full font-medium', COMPANY_TYPE_COLORS[company.company_type], size === 'sm' ? 'text-[10px]' : 'text-xs')}>
          {company.company_type}
        </span>
        {role && <span className={clsx('text-gray-500', size === 'sm' ? 'text-[10px]' : 'text-xs')}>· {role}</span>}
      </div>
    </Link>
  )
}
