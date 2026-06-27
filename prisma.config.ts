import dotenv from 'dotenv'
dotenv.config({ path: '.env.local' })
import { defineConfig, env } from 'prisma/config'

function prepareDbUrl(url: string): string {
  try {
    const parsed = new URL(url)
    parsed.searchParams.set('uselibpqcompat', 'true')
    parsed.searchParams.set('sslmode', 'require')
    return parsed.toString()
  } catch {
    return url
  }
}

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: prepareDbUrl(env('DATABASE_URL')),
  },
})
