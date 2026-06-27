import Link from 'next/link'
import { APP_CONFIG } from '@/lib/config'

export default function Header() {
  return (
    <header className="bg-white border-b border-[#E2E8F0] sticky top-0 z-40">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-[#1B3654] text-lg tracking-tight">
          {APP_CONFIG.name}
        </Link>
        <nav className="flex items-center gap-6 text-sm text-[#64748B]">
          <Link href="/apply" className="bg-[#0D9488] hover:bg-[#0A766D] text-white font-semibold px-4 py-2 rounded-lg transition-colors text-sm">
            Apply Now
          </Link>
        </nav>
      </div>
    </header>
  )
}
