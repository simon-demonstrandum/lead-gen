'use client'

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

interface LandingFAQProps {
  items: FAQItem[]
  title?: string
}

export default function LandingFAQ({ items, title = 'Frequently Asked Questions' }: LandingFAQProps) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-[#1B3654] mb-8 text-center">{title}</h2>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="border border-[#E2E8F0] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left text-[#1B3654] font-medium hover:bg-[#F8FAFC] transition-colors"
              >
                <span>{item.question}</span>
                <svg
                  className={`w-5 h-5 text-[#64748B] transition-transform ${open === i ? 'rotate-180' : ''}`}
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-sm text-[#475569]">{item.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
