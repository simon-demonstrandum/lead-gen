'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cn } from '@/lib/utils'
import type { AddressResult } from '@/lib/address'

const schema = z.object({
  postcode: z.string().min(5, 'Please enter a valid postcode'),
  addressLine1: z.string().min(1, 'Address line 1 is required'),
  addressLine2: z.string().optional(),
  town: z.string().min(1, 'Town is required'),
  county: z.string().optional(),
  country: z.string().default('United Kingdom'),
})

export type Step3Values = z.infer<typeof schema>

interface Step3AddressProps {
  defaultValues?: Partial<Step3Values>
  onNext: (data: Step3Values) => void
  onBack: () => void
  saving?: boolean
}

const fieldClass = (hasError: boolean) => cn(
  'w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-colors',
  hasError ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
)

export default function Step3Address({ defaultValues, onNext, onBack, saving }: Step3AddressProps) {
  const [lookupPostcode, setLookupPostcode] = useState(defaultValues?.postcode ?? '')
  const [addresses, setAddresses] = useState<AddressResult[]>([])
  const [lookingUp, setLookingUp] = useState(false)
  const [lookupError, setLookupError] = useState('')
  const [showManual, setShowManual] = useState(false)

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Step3Values>({
    resolver: zodResolver(schema),
    defaultValues: { country: 'United Kingdom', ...defaultValues },
  })

  async function handleLookup() {
    if (!lookupPostcode.trim()) return
    setLookingUp(true)
    setLookupError('')
    try {
      const res = await fetch(`/api/address?postcode=${encodeURIComponent(lookupPostcode)}`)
      const data = await res.json()
      if (!res.ok || !data.addresses?.length) {
        setLookupError('No addresses found. Please enter your address manually.')
        setShowManual(true)
      } else {
        setAddresses(data.addresses)
      }
    } catch {
      setLookupError('Lookup failed. Please enter your address manually.')
      setShowManual(true)
    } finally {
      setLookingUp(false)
    }
  }

  function selectAddress(addr: AddressResult) {
    setValue('postcode', addr.postcode)
    setValue('addressLine1', addr.line1)
    setValue('addressLine2', addr.line2)
    setValue('town', addr.town)
    setValue('county', addr.county)
    setAddresses([])
    setShowManual(true)
  }

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Postcode</label>
        <div className="flex gap-2">
          <input
            value={lookupPostcode}
            onChange={e => setLookupPostcode(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), handleLookup())}
            placeholder="e.g. SW1A 1AA"
            className="flex-1 border border-[#CBD5E1] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent uppercase"
          />
          <button
            type="button"
            onClick={handleLookup}
            disabled={lookingUp}
            className="bg-[#1B3654] hover:bg-[#0f1f33] text-white font-semibold px-4 py-3 rounded-xl text-sm transition-colors disabled:opacity-60 whitespace-nowrap"
          >
            {lookingUp ? 'Looking up…' : 'Find Address'}
          </button>
        </div>
        {lookupError && <p className="text-[#DC2626] text-xs mt-1">{lookupError}</p>}
      </div>

      {addresses.length > 0 && (
        <div className="border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="bg-[#F8FAFC] px-4 py-2 text-xs font-medium text-[#64748B] border-b border-[#E2E8F0]">
            {addresses.length} address{addresses.length !== 1 ? 'es' : ''} found — select yours
          </div>
          <div className="max-h-48 overflow-y-auto divide-y divide-[#F1F5F9]">
            {addresses.map((addr, i) => (
              <button
                key={i}
                type="button"
                onClick={() => selectAddress(addr)}
                className="w-full text-left px-4 py-3 text-sm text-[#1B3654] hover:bg-[#F0FDF4] transition-colors"
              >
                {[addr.line1, addr.line2, addr.town].filter(Boolean).join(', ')}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => { setAddresses([]); setShowManual(true) }}
            className="w-full text-left px-4 py-3 text-xs text-[#64748B] hover:text-[#1B3654] border-t border-[#E2E8F0] transition-colors"
          >
            Enter address manually
          </button>
        </div>
      )}

      {(showManual || defaultValues?.addressLine1) && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Address Line 1</label>
            <input {...register('addressLine1')} className={fieldClass(!!errors.addressLine1)} />
            {errors.addressLine1 && <p className="text-[#DC2626] text-xs mt-1">{errors.addressLine1.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Address Line 2 <span className="text-[#94A3B8]">(optional)</span></label>
            <input {...register('addressLine2')} className={fieldClass(false)} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Town / City</label>
              <input {...register('town')} className={fieldClass(!!errors.town)} />
              {errors.town && <p className="text-[#DC2626] text-xs mt-1">{errors.town.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1B3654] mb-1.5">County <span className="text-[#94A3B8]">(optional)</span></label>
              <input {...register('county')} className={fieldClass(false)} />
            </div>
          </div>
          <input type="hidden" {...register('postcode')} value={lookupPostcode} />
        </div>
      )}

      {!showManual && !addresses.length && (
        <button type="button" onClick={() => setShowManual(true)} className="text-sm text-[#64748B] underline hover:text-[#1B3654]">
          Enter address manually
        </button>
      )}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onBack} className="flex-1 border-2 border-[#CBD5E1] text-[#64748B] font-semibold py-3 rounded-xl hover:border-[#1B3654] hover:text-[#1B3654] transition-colors">
          Back
        </button>
        <button type="submit" disabled={saving} className="flex-1 bg-[#0D9488] hover:bg-[#0A766D] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors">
          {saving ? 'Saving…' : 'Continue'}
        </button>
      </div>
    </form>
  )
}
