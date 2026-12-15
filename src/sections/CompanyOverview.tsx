import {
  Anchor,
  Building2,
  CalendarDays,
  Factory,
  MapPin,
  type LucideIcon,
} from 'lucide-react'
import { overview } from '../data/content'
import { Reveal } from '../components/Reveal'
import { ArrowDisc, SlideHeading } from '../components/SlideMeta'

const factIcons: Record<(typeof overview.facts)[number]['icon'], LucideIcon> = {
  calendar: CalendarDays,
  building: Building2,
  pin: MapPin,
  anchor: Anchor,
}

export function CompanyOverview() {
  return (
    <section
      id="tentang"
      aria-label="Company Overview"
      className="page-section tint-red bg-surface"
    >
      <div className="section-inner">
        <SlideHeading title="Company Overview" label="Tentang Perusahaan" />

        <div className="mt-8 grid gap-5 md:mt-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-7">
        <div className="min-w-0">
          <Reveal>
            <p className="max-w-[43rem] text-[14px] leading-[1.75] text-steel-600 md:text-[15px]">
              {overview.intro[0]}
            </p>
            <p className="mt-3 max-w-[43rem] text-[14px] leading-[1.75] text-steel-500 md:text-[15px]">
              {overview.intro[1]}
            </p>
          </Reveal>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {overview.facts.map((fact, index) => {
              const Icon = factIcons[fact.icon]
              return (
                <Reveal key={fact.label} delay={index * 60}>
                  <div className="flex h-full items-start gap-3 rounded-[22px] bg-surface p-4 ring-1 ring-steel-200/70 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm md:p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong ring-1 ring-brand/10">
                      <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] font-medium tracking-[0.15em] text-brand-strong uppercase">
                        {fact.label}
                      </p>
                      <p className="mt-1.5 text-[17px] leading-[1.15] font-bold tracking-[-0.03em] text-navy-900 md:text-[19px]">
                        {fact.value}
                      </p>
                      <p className="mt-1 text-[11px] text-steel-500 md:text-xs">{fact.note}</p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={180} className="relative mt-3 overflow-hidden rounded-[24px] bg-navy-900 p-4 text-white md:p-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-10 h-40 w-40 rounded-full bg-brand/30 blur-3xl"
            />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_0_3px_rgba(244,0,1,0.25)]" />
                <span className="text-sm font-semibold tracking-[-0.01em]">Lini Usaha</span>
                <span className="font-mono text-[9px] tracking-[0.16em] text-white/65 uppercase">
                  Business Lines
                </span>
              </div>
              <ArrowDisc brand size={13} />
            </div>
            <div className="relative mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {overview.businessLines.map((line) => (
                <span
                  key={line}
                  className="flex min-h-11 items-center justify-center rounded-full bg-white px-3 text-center text-[11px] leading-tight font-bold tracking-[-0.01em] text-navy-900 md:text-xs"
                >
                  {line}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal
          delay={120}
          className="relative min-h-[360px] overflow-hidden rounded-[26px] bg-navy-900 lg:min-h-[500px]"
        >
          <img
            src="/images/overview.webp"
            alt="Ilustrasi kawasan galangan kapal dengan crane"
            width={1300}
            height={1944}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[52%_48%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-navy-950/10"
          />
          <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/92 px-3.5 py-2 text-[11px] font-semibold text-navy-900 shadow-sm backdrop-blur-sm md:top-5 md:left-5">
            <Factory size={13} strokeWidth={2} className="text-brand" aria-hidden="true" />
            Shipyard · Samarinda
          </div>
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 md:inset-x-6 md:bottom-6">
            <div>
              <p className="font-mono text-[9px] tracking-[0.18em] text-white/60 uppercase">
                Est. 2002
              </p>
              <p className="mt-1.5 max-w-[17rem] text-[19px] leading-[1.15] font-semibold tracking-[-0.03em] text-white md:text-[22px]">
                Galangan Jl. Olah Bebaya, Samarinda
              </p>
            </div>
            <span className="hidden shrink-0 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[9px] tracking-wide text-white/75 uppercase backdrop-blur-sm sm:inline-flex">
              Ilustrasi
            </span>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  )
}
