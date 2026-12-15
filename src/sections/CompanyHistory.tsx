import { history } from '../data/content'
import { Reveal } from '../components/Reveal'
import { SlideHeading } from '../components/SlideMeta'

export function CompanyHistory() {
  return (
    <section id="sejarah" aria-label="Company History" className="page-section bg-white">
      <div className="section-inner">
        <SlideHeading title="Company History" label="Perjalanan Perusahaan" />

        <div className="mt-8 grid gap-6 md:mt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <Reveal className="relative h-[310px] overflow-hidden rounded-[28px] bg-navy-900 md:h-[400px] md:rounded-[36px] lg:h-auto lg:min-h-[470px]">
          <img
            src="/images/history.webp"
            alt="Ilustrasi haluan kapal dan peti kemas saat matahari terbenam"
            width={1100}
            height={733}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[46%_56%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-950/85 via-navy-900/30 to-maroon-900/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-navy-950/10"
          />
          <div className="absolute bottom-7 left-5 md:left-8">
            <p className="font-mono text-[10px] tracking-[0.2em] text-[#ffb3b3] uppercase">
              Est. 2002
            </p>
            <p className="mt-1.5 text-[32px] leading-none font-semibold tracking-[-0.045em] text-white">
              Samarinda
            </p>
            <p className="mt-2 max-w-[15rem] text-xs leading-snug text-white/65">
              Tumbuh bersama kebutuhan armada maritim Kalimantan Timur.
            </p>
          </div>
          <span className="absolute top-5 right-5 rounded-full border border-white/20 bg-white/10 px-2.5 py-1 font-mono text-[9px] tracking-wide text-white/75 uppercase backdrop-blur-sm">
            Ilustrasi
          </span>
        </Reveal>

        <div className="min-w-0 lg:py-2">
          <Reveal>
            <p className="max-w-[36rem] text-sm leading-[1.75] text-steel-500">
              Perjalanan PT Syukur Bersaudara dimulai pada 2002 di Samarinda dan terus
              berkembang bersama kebutuhan armada maritim Kalimantan Timur. Berikut tonggak
              yang tercatat dari profil perusahaan dan pemberitaan.
            </p>
          </Reveal>

          <ol className="mt-4 flex flex-col gap-1">
            {history.map((item, index) => (
              <Reveal key={`${item.year}-${item.title}`} delay={index * 70}>
                <li className="group grid grid-cols-[68px_1fr] items-start gap-3 rounded-[20px] p-2.5 transition-colors duration-300 hover:bg-steel-50 md:grid-cols-[88px_1fr] md:gap-4 md:p-3">
                  <span
                    className={`inline-flex h-8 w-full items-center justify-center rounded-full bg-brand-strong font-mono text-[11px] font-semibold tracking-wide text-white md:h-9 md:text-xs ${
                      item.highlight
                        ? 'shadow-[0_10px_24px_-12px_rgba(197,0,0,0.95)] ring-2 ring-brand/20 ring-offset-2 ring-offset-white'
                        : 'shadow-[0_10px_22px_-16px_rgba(197,0,0,0.8)]'
                    }`}
                  >
                    {item.year}
                  </span>
                  <div className="min-w-0 pt-0.5">
                    <p className="text-[14px] leading-snug font-bold tracking-[-0.02em] text-navy-900 md:text-[15px]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-[1.65] text-steel-500 md:text-[13px]">
                      {item.text}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
        </div>
      </div>
    </section>
  )
}
