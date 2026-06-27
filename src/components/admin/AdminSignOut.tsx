'use client'

import { signOut } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'

export default function AdminSignOut() {
  const router = useRouter()

  async function handleSignOut() {
    await signOut()
    router.push('/admin/login')
  }

  return (
    <button
      onClick={handleSignOut}
      className="text-sm text-[#64748B] hover:text-[#1B3654] transition-colors"
    >
      Sign out
    </button>
  )
}
