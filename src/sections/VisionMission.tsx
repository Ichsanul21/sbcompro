import {
  BadgeCheck,
  Factory,
  ShieldCheck,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { missions, values, vision } from '../data/content'
import { Reveal } from '../components/Reveal'
import { ArrowDisc, SlideHeading } from '../components/SlideMeta'

const valueIcons: Record<(typeof values)[number]['icon'], LucideIcon> = {
  shield: ShieldCheck,
  trend: TrendingUp,
  badge: BadgeCheck,
  users: Users,
}

const missionIcons: LucideIcon[] = [Factory, TrendingUp, Users, ShieldCheck]

export function VisionMission() {
  return (
    <section id="visi-misi" aria-label="Vision & Mission" className="page-section bg-white">
      <div className="section-inner">
        <SlideHeading title="Vision & Mission" label="Visi & Misi" />

        <div className="mt-8 grid gap-4 md:mt-10 lg:grid-cols-[1.52fr_1fr] lg:gap-5">
        <div className="flex flex-col gap-4">
          <Reveal className="relative flex min-h-[280px] flex-col overflow-hidden rounded-[26px] bg-navy-900 p-6 text-white md:min-h-[300px] md:p-9">
            <img
              src="/images/overview.webp"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-br from-navy-950/95 via-navy-900/88 to-maroon-900/75"
            />
            <div
              aria-hidden="true"
              className="absolute -top-20 -right-16 h-56 w-56 rounded-full bg-brand/25 blur-3xl"
            />
            <div className="relative flex flex-1 flex-col justify-between gap-7">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] font-medium tracking-[0.2em] text-white/65 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                  Visi Perusahaan
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1.5 font-mono text-[9px] tracking-[0.16em] text-white/65 uppercase ring-1 ring-white/15">
                  Vision
                </span>
              </div>

              <blockquote>
                <p className="max-w-[37rem] text-[clamp(1.28rem,2.15vw,1.9rem)] leading-[1.3] font-semibold tracking-[-0.03em] text-balance text-white">
                  “{vision.statement}”
                </p>
              </blockquote>

              <p className="font-mono text-[10px] tracking-[0.12em] text-white/60 uppercase">
                {vision.source} · 2026
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="flex items-center justify-between rounded-full bg-navy-900 py-2.5 pr-3 pl-5 text-white">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_0_3px_rgba(244,0,1,0.25)]" />
                <span className="text-sm font-semibold tracking-[-0.01em]">Nilai Kerja</span>
                <span className="font-mono text-[9px] tracking-[0.16em] text-white/65 uppercase">
                  Core Values
                </span>
              </div>
              <ArrowDisc brand size={13} />
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = valueIcons[value.icon]
                return (
                  <div
                    key={value.title}
                    className="rounded-[20px] bg-steel-50 p-3.5 ring-1 ring-steel-200/70 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-sm hover:ring-brand/20"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-brand-strong ring-1 ring-brand/15">
                      <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-sm leading-tight font-bold tracking-[-0.01em] text-navy-900">
                      {value.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[9px] tracking-[0.13em] text-steel-500 uppercase">
                      {value.en}
                    </p>
                    <p className="mt-1.5 text-[11px] leading-snug text-steel-500">{value.text}</p>
                  </div>
                )
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={150} className="soft-card flex flex-col p-4 md:p-5">
          <div className="flex items-center justify-between gap-2 rounded-full bg-brand-soft py-2 pr-2.5 pl-4 ring-1 ring-brand/10">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
              <span className="text-sm font-semibold tracking-[-0.01em] text-navy-900">
                Misi &amp; Komitmen
              </span>
              <span className="font-mono text-[9px] tracking-[0.14em] text-brand-strong/80 uppercase">
                Our Mission
              </span>
            </div>
            <ArrowDisc size={13} />
          </div>

          <ul className="mt-3 flex flex-1 flex-col gap-2.5">
            {missions.map((mission, index) => {
              const Icon = missionIcons[index]
              return (
                <li
                  key={mission.tag}
                  className="flex flex-1 items-center gap-3 rounded-[18px] bg-white p-3.5 ring-1 ring-steel-200/65 transition duration-300 hover:-translate-y-0.5 hover:shadow-sm hover:ring-brand/25"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong ring-1 ring-brand/10">
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="font-mono text-[9px] font-semibold tracking-[0.15em] text-brand-strong uppercase">
                      {mission.tag}
                    </span>
                    <p className="mt-0.5 text-[13px] leading-[1.45] font-medium text-navy-800">
                      {mission.text}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Reveal>
        </div>
      </div>
    </section>
  )
}
