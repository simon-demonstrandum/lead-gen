import Link from 'next/link'
import { APP_CONFIG } from '@/lib/config'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-[#F8FAFC] border-t border-[#E2E8F0] mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-bold text-[#1B3654] mb-1">{APP_CONFIG.name}</p>
            <p className="text-xs text-[#64748B] max-w-sm">
              Your information may be shared with interested third parties in accordance with our{' '}
              <Link href="/privacy" className="underline hover:text-[#1B3654]">Privacy Policy</Link>.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#64748B]">
            <Link href="/privacy" className="hover:text-[#1B3654]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#1B3654]">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-[#1B3654]">Cookie Policy</Link>
          </nav>
        </div>
        <p className="text-xs text-[#94A3B8] mt-6">
          &copy; {year} {APP_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
