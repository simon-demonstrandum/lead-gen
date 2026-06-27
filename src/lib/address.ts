export type AddressResult = {
  line1: string
  line2: string
  town: string
  county: string
  postcode: string
  udprn: string
}

export async function lookupPostcode(postcode: string): Promise<AddressResult[]> {
  const key = process.env.IDEALPOSTCODES_API_KEY
  const res = await fetch(
    `https://api.ideal-postcodes.co.uk/v1/postcodes/${encodeURIComponent(postcode)}?api_key=${key}`
  )
  if (!res.ok) return []
  const data = await res.json()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (data.result || []).map((a: any) => ({
    line1: a.line_1 || '',
    line2: a.line_2 || '',
    town: a.post_town || '',
    county: a.county || '',
    postcode: a.postcode || '',
    udprn: a.udprn || '',
  }))
}
