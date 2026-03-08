'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Zap, Search, Bookmark, LayoutGrid, Building2, Tag, Globe, Shield, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { clsx } from 'clsx'

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: Zap },
  { href: '/events', label: 'Events', icon: LayoutGrid },
  { href: '/opportunities', label: 'Opportunity Map', icon: Globe },
  { href: '/companies', label: 'Companies', icon: Building2 },
  { href: '/themes', label: 'Themes', icon: Tag },
  { href: '/regions', label: 'Regions', icon: Globe },
  { href: '/saved', label: 'Saved', icon: Bookmark },
  { href: '/admin', label: 'Admin', icon: Shield },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 text-white font-bold text-lg">
            <span className="w-7 h-7 rounded-md bg-indigo-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </span>
            <span>Bridge<span className="text-indigo-400">Radar</span></span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors',
                  pathname === href
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </Link>
            ))}
          </div>

          {/* Search + mobile toggle */}
          <div className="flex items-center gap-2">
            <Link href="/search" className="p-2 text-gray-400 hover:text-white transition-colors">
              <Search className="w-4 h-4" />
            </Link>
            <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-gray-400 hover:text-white">
              {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="md:hidden border-t border-gray-800 bg-gray-950 px-4 py-3 flex flex-col gap-1">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={clsx(
                'flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors',
                pathname === href
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/60'
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
