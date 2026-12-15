import { Anchor, Ship } from 'lucide-react'
import { achievements } from '../data/content'
import { Reveal } from '../components/Reveal'
import { ArrowDisc, SlideHeading } from '../components/SlideMeta'

const cards = [
  { ...achievements.production, icon: Ship },
  { ...achievements.facility, icon: Anchor },
]

export function Achievements() {
  return (
    <section
      id="tonggak"
      aria-label="Achievements & Performance"
      className="page-section tint-red bg-surface"
    >
      <div className="section-inner">
        <SlideHeading title="Achievements & Performance" label="Tonggak & Kinerja" />

        <Reveal>
        <p className="mt-5 max-w-[44rem] text-[13px] leading-[1.75] text-steel-500 md:text-sm">
          Rekam jejak produksi dan kapasitas fasilitas yang tercatat hingga 2023—menjadi bekal
          kami untuk terus melayani kebutuhan armada maritim.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-5 md:mt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-7">
        <Reveal className="relative min-h-[320px] overflow-hidden rounded-[26px] bg-navy-900 lg:min-h-[470px]">
          <img
            src="/images/achievements.webp"
            alt="Ilustrasi crane pelabuhan dan kapal saat matahari terbenam"
            width={1300}
            height={1733}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[50%_52%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/5 to-navy-950/15"
          />
          <span className="absolute top-4 right-4 rounded-full border border-white/20 bg-navy-950/35 px-2.5 py-1 font-mono text-[9px] tracking-wide text-white/75 uppercase backdrop-blur-sm md:top-5 md:right-5">
            Ilustrasi
          </span>
          <div className="absolute inset-x-5 bottom-5 md:inset-x-6 md:bottom-6">
            <p className="font-mono text-[9px] tracking-[0.18em] text-[#ffb3b3] uppercase">
              Port &amp; Maritime Activity
            </p>
            <p className="mt-1.5 max-w-[17rem] text-[20px] leading-[1.15] font-semibold tracking-[-0.03em] text-white md:text-[23px]">
              Tumbuh bersama industri maritim Kalimantan Timur
            </p>
          </div>
        </Reveal>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            {cards.map((card, index) => {
              const Icon = card.icon
              return (
                <Reveal key={card.title} delay={index * 80} className="h-full">
                  <article className="flex h-full flex-col rounded-[24px] bg-surface p-3 ring-1 ring-steel-200/75 md:p-3.5">
                    <div className="flex items-center justify-between gap-2 rounded-full bg-navy-900 py-2 pr-2 pl-4 text-white">
                      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2">
                        <h3 className="text-xs font-bold tracking-[-0.01em]">{card.title}</h3>
                        <span className="hidden font-mono text-[9px] tracking-[0.12em] text-white/60 uppercase sm:inline">
                          {card.label}
                        </span>
                      </div>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_6px_14px_-8px_rgba(244,0,1,0.9)] ring-1 ring-white/20">
                        <Icon size={12} strokeWidth={1.8} aria-hidden="true" />
                      </span>
                    </div>

                    <dl className="mt-2.5 flex flex-1 flex-col justify-center divide-y divide-steel-200/80 rounded-[18px] bg-white px-4 py-1 ring-1 ring-steel-200/60">
                      {card.rows.map((row) => (
                        <div key={row.label} className="flex items-center justify-between gap-3 py-2.5">
                          <dt className="text-[11.5px] leading-snug text-steel-500">{row.label}</dt>
                          <dd className="ml-2 shrink-0 text-[13px] font-bold tracking-[-0.02em] whitespace-nowrap text-brand-strong md:text-sm">
                            {row.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal delay={160} className="flex flex-1 flex-col rounded-[24px] bg-navy-900 p-3.5 text-white md:p-4">
            <div className="flex items-center justify-between gap-3 px-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="text-sm font-semibold tracking-[-0.01em]">Tonggak &amp; Proyek</h3>
                <span className="font-mono text-[9px] tracking-[0.15em] text-white/60 uppercase">
                  Key Milestones
                </span>
              </div>
              <ArrowDisc brand size={13} />
            </div>

            <ol className="mt-3 grid flex-1 grid-cols-2 gap-2 rounded-[18px] bg-white p-2.5 text-navy-900 xl:grid-cols-4 xl:gap-1.5">
              {achievements.milestones.map((milestone) => (
                <li
                  key={`${milestone.year}-${milestone.title}`}
                  className="flex h-full flex-col rounded-[14px] border-l-2 border-brand/70 bg-brand-soft/60 p-3 ring-1 ring-brand/10"
                >
                  <span className="font-mono text-[9px] font-semibold tracking-[0.12em] text-brand-strong uppercase">
                    {milestone.year}
                  </span>
                  <p className="mt-1.5 text-[12px] leading-[1.3] font-bold tracking-[-0.015em] text-navy-900">
                    {milestone.title}
                  </p>
                  <p className="mt-1.5 text-[10.5px] leading-[1.5] text-steel-500">
                    {milestone.note}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
        </div>
      </div>
    </section>
  )
}
