/**
 * Creates the first admin user for the lead-gen admin portal.
 * Run once after your first migration (with the dev server running):
 *
 *   ADMIN_EMAIL=you@example.com ADMIN_PASSWORD=securepassword npx tsx --env-file=.env.local scripts/create-admin.ts
 */
async function main() {
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  const appUrl = process.env.BETTER_AUTH_URL || 'http://localhost:3000'

  if (!email || !password) {
    console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD environment variables.')
    process.exit(1)
  }

  const res = await fetch(`${appUrl}/api/auth/sign-up/email`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: appUrl },
    body: JSON.stringify({ email, password, name: 'Admin' }),
  })

  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    console.error('Failed to create admin user:', body)
    process.exit(1)
  }

  console.log(`✓ Admin user created: ${email}`)
}

main()
