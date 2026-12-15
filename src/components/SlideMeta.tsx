import { ArrowUpRight } from 'lucide-react'

type SlideHeadingProps = {
  title: string
  label: string
  dark?: boolean
  className?: string
}

/** Big English section title with a small Indonesian descriptor, like the reference deck. */
export function SlideHeading({ title, label, dark = false, className = '' }: SlideHeadingProps) {
  return (
    <div className={className}>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        <h2 className={`section-title text-balance ${dark ? 'text-white' : ''}`}>{title}</h2>
        <span
          className={`kicker inline-flex items-center gap-1.5 ${
            dark ? 'text-[#ff9a9a]' : 'text-brand-strong'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white' : 'bg-brand shadow-[0_0_0_3px_rgba(244,0,1,0.14)]'}`}
          />
          {label}
        </span>
      </div>
    </div>
  )
}

type ArrowDiscProps = {
  dark?: boolean
  brand?: boolean
  className?: string
  size?: number
}

/** Circular arrow used on cards and bars throughout the page. */
export function ArrowDisc({ dark = false, brand = false, className = '', size = 15 }: ArrowDiscProps) {
  const tone = brand
    ? 'border-brand-strong bg-brand-strong text-white shadow-[0_8px_18px_-10px_rgba(197,0,0,0.8)]'
    : dark
      ? 'border-white/15 bg-white/10 text-white'
      : 'border-brand/15 bg-brand-soft text-brand-strong'

  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${tone} ${className}`}
    >
      <ArrowUpRight size={size} strokeWidth={1.8} />
    </span>
  )
}
