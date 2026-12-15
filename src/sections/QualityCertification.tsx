import { ClipboardCheck, ShieldCheck } from 'lucide-react'
import { quality } from '../data/content'
import { Reveal } from '../components/Reveal'
import { ArrowDisc, SlideHeading } from '../components/SlideMeta'

const rowTones = {
  navy: 'bg-navy-900',
  brand: 'bg-brand-strong',
  maroon: 'bg-maroon-900',
} as const

const panelIcons = {
  shield: ShieldCheck,
  clipboard: ClipboardCheck,
} as const

export function QualityCertification() {
  return (
    <section id="mutu" aria-label="Quality & Certification" className="stacked-section">
      <div className="relative overflow-hidden bg-navy-950">
        <img
          src="/images/quality-bg.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[50%_45%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/97 via-navy-950/88 to-navy-900/65"
        />
        <div
          aria-hidden="true"
          className="absolute -top-24 right-10 h-64 w-64 rounded-full bg-brand/30 blur-3xl"
        />
        <div className="section-inner py-16 md:py-24 lg:py-28">
          <SlideHeading title="Quality & Certification" label="Mutu & Kepatuhan" dark />
          <Reveal>
            <p className="mt-5 max-w-[44rem] text-[13px] leading-[1.75] text-white/65 md:text-sm">
              {quality.intro}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="section-inner grid gap-6 py-10 md:py-14 lg:grid-cols-[1.16fr_0.84fr] lg:gap-8 lg:py-16">
        <div className="flex flex-col gap-2.5">
          {quality.rows.map((row, index) => (
            <Reveal key={row.label} delay={index * 55}>
              <div className="flex flex-col gap-2 rounded-[22px] bg-surface p-1.5 ring-1 ring-steel-200/70 transition duration-300 hover:bg-white hover:shadow-sm sm:flex-row sm:items-center sm:rounded-full sm:pr-5">
                <span
                  className={`inline-flex min-h-10 shrink-0 items-center justify-center rounded-full px-4 text-center text-[11px] font-semibold tracking-[0.01em] text-white sm:w-[148px] md:text-xs ${
                    rowTones[row.tone]
                  }`}
                >
                  {row.label}
                </span>
                <p className="px-2.5 pb-2 text-[12.5px] leading-[1.55] text-steel-600 sm:px-3 sm:pb-0 md:text-[13px]">
                  {row.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140} className="soft-card flex flex-col p-4 md:p-5">
          <div className="flex items-center justify-between gap-3 px-1">
            <div>
              <p className="flex items-center gap-2 text-sm font-bold tracking-[-0.02em] text-navy-900">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_0_3px_rgba(244,0,1,0.14)]" />
                Komitmen Mutu
              </p>
              <p className="mt-0.5 pl-3.5 font-mono text-[9px] tracking-[0.15em] text-brand-strong/80 uppercase">
                Quality Commitment
              </p>
            </div>
            <ArrowDisc size={13} />
          </div>

          <div className="mt-4 grid flex-1 grid-cols-2 gap-2.5">
            {quality.panels.map((panel) => {
              const Icon = panelIcons[panel.icon]
              return (
                <div
                  key={panel.title}
                  className="relative flex flex-col items-center justify-center overflow-hidden rounded-[22px] bg-white px-2.5 py-5 text-center ring-1 ring-brand/10 md:py-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 top-2 h-px bg-gradient-to-r from-transparent via-steel-200 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-6 bottom-2 h-px bg-gradient-to-r from-transparent via-steel-200 to-transparent"
                  />
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand-strong ring-4 ring-white shadow-[0_10px_20px_-14px_rgba(197,0,0,0.55)]">
                    <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <p className="mt-3 font-mono text-[9px] font-medium tracking-[0.14em] text-brand-strong uppercase md:text-[9px]">
                    {panel.kicker}
                  </p>
                  <p className="mt-0.5 text-[30px] leading-none font-semibold tracking-[-0.05em] text-navy-900">
                    {panel.title}
                  </p>
                  <p className="mt-1.5 text-[10.5px] leading-tight text-steel-500">
                    {panel.subtitle}
                  </p>
                  <span aria-hidden="true" className="mt-3 h-1 w-9 rounded-full bg-brand" />
                </div>
              )
            })}
          </div>

          <p className="mt-3 px-1 text-center text-[10.5px] leading-relaxed text-steel-500">
            {quality.note}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
