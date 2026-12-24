import { ArrowUpRight, MapPin } from 'lucide-react'
import { company } from '../data/content'

function RoundBadge({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-full bg-white text-navy-900 shadow-[0_20px_44px_-18px_rgba(197,0,0,0.55)] ring-[5px] ring-white/80 ${
        compact ? 'h-[104px] w-[104px]' : 'h-[132px] w-[132px] xl:h-[142px] xl:w-[142px]'
      } ${className}`}
    >
      <img
        src="/logo-sb.png"
        alt="Logo PT Syukur Bersaudara"
        width={compact ? 44 : 66}
        height={compact ? 44 : 66}
        className={compact ? 'h-11 w-11 object-contain' : 'h-[66px] w-[66px] object-contain xl:h-[72px] xl:w-[72px]'}
      />
      <span
        className={`font-mono font-bold tracking-[0.14em] text-navy-900 uppercase ${
          compact ? 'mt-0.5 text-[7px]' : 'mt-1 text-[9px]'
        }`}
      >
        Syukur Bersaudara
      </span>
      <span className={`font-mono tracking-[0.2em] text-brand-strong uppercase ${compact ? 'mt-0.5 text-[6px]' : 'mt-0.5 text-[7px]'}`}>
        Since 2002
      </span>
    </div>
  )
}

export function Hero() {
  return (
    <section id="top" className="stacked-section" aria-labelledby="hero-title">
      {/* Object-bounding-box clip gives the photo its curved diagonal edge at every size. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="hero-photo-shape" clipPathUnits="objectBoundingBox">
            <path d="M0.41,0 H1 V1 H0.245 C0.075,0.905 0.006,0.74 0.04,0.555 C0.075,0.37 0.22,0.185 0.41,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-brand/[0.045] blur-3xl"
      />

      <div className="section-inner">
        <div className="grid lg:min-h-[760px] lg:grid-cols-[1.03fr_0.97fr]">
          {/* Copy */}
          <div className="relative z-20 flex flex-col pt-24 pb-7 sm:pt-28 sm:pb-9 md:pt-28 md:pb-10 lg:pt-32 lg:pb-14 lg:pr-8 xl:pt-36 xl:pr-12">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-white">
                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-80" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand" />
                </span>
                Since {company.since}
              </span>
              <span className="pill-light">Galangan Kapal &amp; Shipyard</span>
            </div>

            <div className="my-auto pt-10 pb-9 sm:pt-14 lg:py-8">
              <h1
                id="hero-title"
                className="text-[clamp(2.9rem,12.8vw,4.6rem)] leading-[0.92] font-semibold tracking-[-0.06em] text-navy-900 lg:text-[clamp(3.9rem,6.1vw,5.9rem)]"
              >
                <span className="block">PT Syukur</span>{' '}
                <span className="block">Bersaudara</span>
              </h1>
              <p className="mt-6 max-w-[30rem] border-l-[3px] border-brand pl-4 text-[16px] leading-[1.55] font-semibold tracking-[-0.01em] text-navy-800 md:text-[18px]">
                {company.tagline}
              </p>
              <p className="mt-3 max-w-[31rem] text-[13px] leading-relaxed text-steel-500 md:text-sm">
                {company.heroDescription}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <a href="#kontak" className="btn-primary">
                  Konsultasikan Proyek
                  <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                </a>
                <a href="#layanan" className="btn-outline">
                  Jelajahi Layanan
                </a>
              </div>
            </div>

            <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-steel-200/80 pt-5 text-[12px] text-steel-500 md:text-[13px]">
              <li className="flex items-center gap-1.5">
                <MapPin size={13} strokeWidth={2} className="text-brand" aria-hidden="true" />
                {company.officeShort}
              </li>
              <li aria-hidden="true" className="hidden h-3.5 w-px bg-steel-300 sm:block" />
              <li>
                <a
                  href={company.phoneHref}
                  className="inline-flex min-h-11 items-center font-medium text-steel-600 transition-colors hover:text-brand-strong"
                >
                  {company.phoneDisplay}
                </a>
              </li>
              <li aria-hidden="true" className="hidden h-3.5 w-px bg-steel-300 sm:block" />
              <li className="hidden sm:block">
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 font-medium text-steel-600 transition-colors hover:text-brand-strong"
                >
                  LinkedIn
                  <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Photo: tablet & mobile */}
          <div className="relative mb-8 h-[310px] overflow-hidden rounded-r-[34px] sm:h-[400px] lg:hidden">
            <div
              aria-hidden="true"
              className="absolute top-[9%] left-[3%] h-28 w-28 rounded-full bg-[#d7e5ee] sm:h-36 sm:w-36"
            />
            <img
              src="/images/hero.webp"
              alt="Tugboat SYUKUR 78 berlayar di perairan"
              width={1152}
              height={864}
              fetchPriority="high"
              decoding="async"
              className="hero-photo-clip absolute inset-0 h-full w-full object-cover object-[56%_52%]"
            />
            <RoundBadge compact className="absolute right-4 bottom-4 z-20 sm:right-7 sm:bottom-6" />
          </div>

          {/* Photo: desktop */}
          <div className="relative mt-28 mb-8 hidden overflow-hidden rounded-[36px] bg-white lg:block xl:mt-32 xl:mb-10">
            <div
              aria-hidden="true"
              className="absolute top-[8%] left-[3%] z-0 h-40 w-40 rounded-full bg-[#d7e5ee] xl:h-48 xl:w-48"
            />
            <img
              src="/images/hero.webp"
              alt="Tugboat SYUKUR 78 berlayar di perairan"
              width={1152}
              height={864}
              fetchPriority="high"
              decoding="async"
              className="hero-photo-clip absolute inset-0 z-10 h-full w-full object-cover object-[55%_52%]"
            />
            <RoundBadge className="absolute right-8 bottom-8 z-20 xl:right-10 xl:bottom-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
