import { NextRequest, NextResponse } from 'next/server'
import { lookupPostcode } from '@/lib/address'

export async function GET(req: NextRequest) {
  const postcode = req.nextUrl.searchParams.get('postcode')
  if (!postcode) return NextResponse.json({ error: 'Missing postcode' }, { status: 400 })

  const addresses = await lookupPostcode(postcode)
  return NextResponse.json({ addresses })
}
