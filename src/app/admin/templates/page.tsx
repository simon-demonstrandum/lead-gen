import Image from 'next/image'
import { STYLES } from '@/lib/styles-data'

export const metadata = { title: 'Landing Templates' }

export default function AdminTemplatesPage() {
  const isDev = process.env.NODE_ENV !== 'production'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-lg font-bold text-[#1B3654]">Landing Templates</h1>
        <p className="text-sm text-[#64748B] mt-0.5">
          12 styles × 3 variants each. Pick a style, preview it, then copy the component
          from <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">src/templates/landing/</code> into{' '}
          <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">src/app/(landing)/</code> and adapt the content.
        </p>
        {!isDev && (
          <p className="mt-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 inline-block">
            Live previews are only available in development. Run <code>npm run dev</code> and visit{' '}
            <code>/templates/[slug]</code>.
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        {STYLES.map(s => (
          <div key={s.index} className="bg-white rounded-xl border border-[#E2E8F0] overflow-hidden flex flex-col">
            {/* Thumbnail */}
            <div
              className="relative h-40 overflow-hidden"
              style={{ background: s.bg }}
            >
              <Image
                src={s.thumb}
                alt={`${s.name} preview`}
                fill
                className="object-cover object-top"
              />
              <div className="absolute top-2 left-2 flex items-center gap-1.5">
                <span className="bg-black/60 text-white text-xs font-mono px-2 py-0.5 rounded-full">
                  {s.index}
                </span>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: s.accent + '22', color: s.accent }}
                >
                  {s.tagAesthetic}
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 flex flex-col flex-1 gap-3">
              <div>
                <p className="text-xs text-[#64748B] mb-0.5">{s.vertical}</p>
                <h2 className="text-sm font-semibold text-[#1B3654]">{s.name}</h2>
                <p className="text-xs text-[#64748B] mt-1 leading-relaxed">{s.desc}</p>
              </div>

              <div className="flex flex-wrap gap-1">
                {[s.tagForm, s.tagLayout, s.tagTone].map(tag => (
                  <span key={tag} className="text-xs bg-[#F1F5F9] text-[#64748B] px-2 py-0.5 rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Variant links */}
              <div className="mt-auto pt-3 border-t border-[#F1F5F9] space-y-1">
                {[
                  { label: 'Signature lander', href: s.href.replace(/^\//, '') },
                  { label: `Campaign: ${s.campaign}`, href: s.campaignHref.replace(/^\//, '') },
                  { label: 'Split lander', href: s.splitHref.replace(/^\//, '') },
                ].map(v => (
                  isDev ? (
                    <a
                      key={v.href}
                      href={`/templates/${v.href}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-[#0D9488] hover:underline"
                    >
                      <span className="text-[#CBD5E1]">↳</span> {v.label}
                    </a>
                  ) : (
                    <p key={v.href} className="text-xs text-[#94A3B8]">
                      <span className="text-[#CBD5E1]">↳</span>{' '}
                      <code className="text-[10px]">/templates/{v.href}</code>
                    </p>
                  )
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
