import { APP_CONFIG } from '@/lib/config'
import AdminSignOut from '@/components/admin/AdminSignOut'
import AdminNav from '@/components/admin/AdminNav'

export const metadata = { title: `Admin — ${APP_CONFIG.name}` }

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="bg-white border-b border-[#E2E8F0] sticky top-0 z-40">
        <header className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#1B3654]">{APP_CONFIG.name}</span>
            <span className="text-[#CBD5E1]">·</span>
            <span className="text-sm text-[#64748B]">Admin</span>
          </div>
          <AdminSignOut />
        </header>
        <AdminNav />
      </div>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {children}
      </main>
    </div>
  )
}
