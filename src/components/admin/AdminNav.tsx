'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NAV_ITEMS = [
  { href: '/admin', label: 'Submissions', exact: true },
  { href: '/admin/erasure', label: 'Erasure Requests', exact: false },
  { href: '/admin/templates', label: 'Templates', exact: false },
]

export default function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="border-b border-[#E2E8F0] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex gap-0 h-10 items-end">
        {NAV_ITEMS.map(item => {
          const active = item.exact ? pathname === item.href : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-4 h-10 flex items-center text-xs font-medium border-b-2 transition-colors ${
                active
                  ? 'border-[#1B3654] text-[#1B3654]'
                  : 'border-transparent text-[#64748B] hover:text-[#1B3654]'
              }`}
            >
              {item.label}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
