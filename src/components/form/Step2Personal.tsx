'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { cn } from '@/lib/utils'

const schema = z.object({
  title: z.enum(['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Prof', 'Mx'], { required_error: 'Please select a title' }),
  firstName: z.string().min(1, 'First name is required').max(100),
  lastName: z.string().min(1, 'Last name is required').max(100),
  dateOfBirth: z.string().min(1, 'Date of birth is required'),
})

export type Step2Values = z.infer<typeof schema>

interface Step2PersonalProps {
  defaultValues?: Partial<Step2Values>
  onNext: (data: Step2Values) => void
  onBack: () => void
  saving?: boolean
}

const TITLES = ['Mr', 'Mrs', 'Ms', 'Miss', 'Dr', 'Prof', 'Mx'] as const

const fieldClass = (hasError: boolean) => cn(
  'w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:border-transparent transition-colors',
  hasError ? 'border-[#DC2626]' : 'border-[#CBD5E1]'
)

export default function Step2Personal({ defaultValues, onNext, onBack, saving }: Step2PersonalProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<Step2Values>({
    resolver: zodResolver(schema),
    defaultValues,
  })

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Title</label>
        <select {...register('title')} className={fieldClass(!!errors.title)}>
          <option value="">Select title</option>
          {TITLES.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        {errors.title && <p className="text-[#DC2626] text-xs mt-1">{errors.title.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#1B3654] mb-1.5">First Name</label>
          <input {...register('firstName')} autoComplete="given-name" className={fieldClass(!!errors.firstName)} />
          {errors.firstName && <p className="text-[#DC2626] text-xs mt-1">{errors.firstName.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Last Name</label>
          <input {...register('lastName')} autoComplete="family-name" className={fieldClass(!!errors.lastName)} />
          {errors.lastName && <p className="text-[#DC2626] text-xs mt-1">{errors.lastName.message}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-[#1B3654] mb-1.5">Date of Birth</label>
        <input
          {...register('dateOfBirth')}
          type="date"
          max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split('T')[0]}
          className={fieldClass(!!errors.dateOfBirth)}
        />
        {errors.dateOfBirth && <p className="text-[#DC2626] text-xs mt-1">{errors.dateOfBirth.message}</p>}
      </div>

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
