import { Globe2, ShieldCheck, Target } from 'lucide-react'
import { network } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SlideHeading } from '../components/SlideMeta'

const rowIcons = [Target, ShieldCheck] as const

const nodeStyles = {
  brand: {
    dot: 'bg-brand ring-white',
    label: 'ring-brand/20',
    accent: 'bg-brand',
  },
  navy: {
    dot: 'bg-navy-900 ring-white',
    label: 'ring-brand/15',
    accent: 'bg-brand-strong',
  },
  outline: {
    dot: 'bg-white ring-2 ring-navy-900',
    label: 'ring-brand/15',
    accent: 'bg-navy-900',
  },
} as const

const placementClasses = {
  top: 'bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 text-center md:bottom-[calc(100%+12px)]',
  bottom: 'top-[calc(100%+10px)] left-1/2 -translate-x-1/2 text-center md:top-[calc(100%+12px)]',
  left: 'top-1/2 right-[calc(100%+10px)] -translate-y-1/2 text-left md:right-[calc(100%+14px)]',
} as const

export function GlobalNetwork() {
  return (
    <section id="jaringan" aria-label="Global Network" className="page-section bg-white">
      <div className="section-inner">
        <SlideHeading title="Global Network" label="Jangkauan Pasar" />

        <Reveal>
          <p className="mt-5 max-w-[44rem] text-[13px] leading-[1.75] text-steel-500 md:text-sm">
            {network.intro}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 md:mt-10 xl:grid-cols-[1.25fr_0.75fr] xl:items-stretch xl:gap-5">
          {/* Illustrative map zoomed to Indonesia */}
          <Reveal
            delay={80}
            className="flex flex-col justify-center overflow-hidden rounded-[26px] bg-[radial-gradient(ellipse_70%_80%_at_50%_45%,#faedef_0%,#faf8f9_52%,#ffffff_100%)] ring-1 ring-brand/10"
          >
            <div className="relative mx-auto aspect-[1800/881] w-full">
              <img
                src="/images/indonesia-map.webp"
                alt=""
                aria-hidden="true"
                width={1800}
                height={881}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover select-none"
              />

              {/* Dashed connection arcs from Samarinda to the domestic and international nodes */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <path
                  d="M48.2 48.9 Q 76 34 93.5 12.8"
                  fill="none"
                  stroke="#c50000"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                  opacity="0.6"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M48.2 48.9 Q 35 64 26.8 73.2"
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  strokeLinecap="round"
                  opacity="0.45"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>

              {network.nodes.map((node) => {
                const style = nodeStyles[node.tone]
                const isHub = node.id === 'hub'
                const centered = node.placement !== 'left'

                return (
                  <div
                    key={node.id}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                  >
                    <span
                      className={`relative flex h-3.5 w-3.5 items-center justify-center rounded-full shadow-sm ring-[3px] md:h-4 md:w-4 ${
                        style.dot
                      } ${isHub ? 'map-pulse text-brand' : ''}`}
                    >
                      {isHub && (
                        <span
                          aria-hidden="true"
                          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-45"
                        />
                      )}
                      {node.tone !== 'outline' && (
                        <span className="relative h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
                      )}
                    </span>

                    <div
                      className={`absolute z-20 hidden w-max rounded-[16px] bg-white px-3.5 py-2.5 shadow-float ring-1 sm:block ${
                        style.label
                      } ${placementClasses[node.placement]}`}
                    >
                      <span className={`flex items-center gap-1.5 ${centered ? 'justify-center' : ''}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${style.accent}`} aria-hidden="true" />
                        <span className="text-[12px] leading-none font-bold tracking-[-0.01em] whitespace-nowrap text-navy-900">
                          {node.title}
                        </span>
                      </span>
                      <span className="mt-1 block text-[10px] leading-none font-medium whitespace-nowrap text-steel-500">
                        {node.subtitle}
                      </span>
                    </div>
                  </div>
                )
              })}

              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1.5 font-mono text-[9px] font-medium tracking-[0.12em] text-steel-500 uppercase ring-1 ring-brand/10 backdrop-blur-sm md:top-5 md:left-5">
                <Globe2 size={11} strokeWidth={1.8} className="text-brand-strong" aria-hidden="true" />
                Peta ilustratif
              </span>
            </div>

            {/* Compact legend keeps the map readable on phones where floating labels would collide. */}
            <ul className="grid gap-1.5 border-t border-brand/10 bg-white/70 px-4 py-3.5 sm:hidden">
              {network.nodes.map((node) => (
                <li key={node.id} className="flex items-center gap-2 text-[11px]">
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      node.tone === 'brand'
                        ? 'bg-brand'
                        : node.tone === 'navy'
                          ? 'bg-navy-900'
                          : 'bg-white ring-2 ring-navy-900'
                    }`}
                  />
                  <span className="font-semibold text-navy-900">{node.title}</span>
                  <span aria-hidden="true" className="text-steel-300">
                    /
                  </span>
                  <span className="text-steel-500">{node.subtitle}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Market focus & partners panel, placed to the right of the map on wide screens */}
          <Reveal
            delay={140}
            className="panel-network relative flex flex-col overflow-hidden rounded-[26px] px-5 py-5 text-white ring-1 ring-brand/20 md:px-6 md:py-6 xl:px-7"
          >
            <div aria-hidden="true" className="dot-grid-fade pointer-events-none absolute inset-0 opacity-35" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full border border-white/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full border border-brand/25"
            />
            <img
              src="/logo-sb.png"
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute -right-8 -bottom-10 h-52 w-52 rotate-12 object-contain opacity-[0.09]"
            />

            <div className="relative z-10 flex flex-1 flex-col justify-center gap-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_22px_-12px_rgba(244,0,1,0.95)] ring-1 ring-white/20">
                    <Globe2 size={17} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[13px] leading-tight font-bold tracking-[-0.01em]">
                      Jangkauan Layanan
                    </p>
                    <p className="mt-0.5 font-mono text-[8.5px] tracking-[0.16em] text-white/55 uppercase">
                      Service Coverage
                    </p>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-[8px] font-semibold tracking-[0.12em] text-[#ffb3b3] uppercase ring-1 ring-brand/20">
                  <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                  </span>
                  Siap Melayani
                </span>
              </div>

              <p className="text-[16px] leading-[1.35] font-semibold tracking-[-0.02em] text-white md:text-[17px]">
                Siap melayani kebutuhan armada, dari pasar domestik hingga{' '}
                <span className="text-[#ff9b9b]">internasional</span>.
              </p>

              <div className="flex flex-col gap-2.5">
                {network.rows.map((row, rowIndex) => {
                  const Icon = rowIcons[rowIndex]
                  return (
                    <div
                      key={row.label}
                      className="rounded-2xl bg-white/[0.055] p-3 ring-1 ring-white/10"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand/15 text-[#ff9b9b] ring-1 ring-brand/25">
                            <Icon size={13} strokeWidth={1.9} aria-hidden="true" />
                          </span>
                          <p className="text-[12.5px] leading-none font-semibold tracking-[-0.01em]">
                            {row.label}
                          </p>
                        </div>
                        <span className="font-mono text-[8px] tracking-[0.14em] text-white/45 uppercase">
                          {row.en}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {row.pills.map((pill, index) => {
                          const isPrimary = index === 0
                          const isHighlighted = rowIndex === 0 && index === 1
                          return (
                            <span
                              key={pill}
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] leading-none font-semibold ${
                                isPrimary
                                  ? 'bg-brand-strong text-white shadow-[0_8px_16px_-10px_rgba(0,0,0,0.9)]'
                                  : isHighlighted
                                    ? 'bg-white text-navy-900 shadow-[0_8px_16px_-12px_rgba(0,0,0,0.7)]'
                                    : 'bg-white/[0.07] text-white ring-1 ring-white/15'
                              }`}
                            >
                              {isHighlighted && (
                                <Globe2
                                  size={12}
                                  strokeWidth={2}
                                  className="text-brand-strong"
                                  aria-hidden="true"
                                />
                              )}
                              {pill}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
