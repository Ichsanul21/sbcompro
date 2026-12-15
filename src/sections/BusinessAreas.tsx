import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/content'
import { Reveal } from '../components/Reveal'
import { ArrowDisc, SlideHeading } from '../components/SlideMeta'

export function BusinessAreas() {
  return (
    <section
      id="layanan"
      aria-label="Business Areas"
      className="page-section overflow-hidden bg-navy-950 text-white"
    >
      <img
        src="/images/business-bg.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover opacity-25 grayscale"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-950/93 to-navy-900/85"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 h-[420px] w-[420px] translate-x-1/3 -translate-y-1/3 rounded-full bg-brand/35 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-[#1d4ed8]/15 blur-[100px]"
      />

      <div className="section-inner">
        <SlideHeading title="Business Areas" label="Bidang Usaha" dark />
        <Reveal>
          <p className="mt-5 max-w-[42rem] text-[13px] leading-[1.75] text-white/65 md:text-sm">
            Empat lini pekerjaan utama untuk mendukung operasional armada—dari pembangunan kapal
            baru hingga perbaikan, docking, dan konversi kapal maupun barge.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-x-4 gap-y-6 sm:grid-cols-2 md:mt-10 xl:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.no} delay={index * 80} className="group h-full">
              <div className="flex h-full flex-col">
                <div className="mb-2 flex items-center justify-between gap-2 rounded-full bg-white py-2 pr-2 pl-4 text-navy-900 shadow-[0_14px_28px_-20px_rgba(0,0,0,0.8)]">
                  <span className="flex items-center gap-2 text-[13px] font-bold tracking-[-0.02em]">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />
                    {service.tab}
                  </span>
                  <ArrowDisc size={12} className="h-7 w-7 transition duration-300 group-hover:border-brand-strong group-hover:bg-brand-strong group-hover:text-white" />
                </div>

                <article className="flex flex-1 flex-col rounded-[24px] bg-white p-2.5 text-navy-900 shadow-[0_22px_44px_-30px_rgba(0,0,0,0.85)]">
                  <div className="relative h-[150px] overflow-hidden rounded-[18px] bg-steel-100 md:h-[138px] xl:h-[148px]">
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={1000}
                      height={667}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-brand px-2 py-1 font-mono text-[9px] font-semibold tracking-wider text-white shadow-[0_8px_16px_-8px_rgba(0,0,0,0.55)]">
                      {service.no}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-2 pt-3.5 pb-2">
                    <h3 className="text-[15px] leading-snug font-bold tracking-[-0.025em] text-navy-900">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-[1.65] text-steel-500">
                      {service.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {service.chips.map((chip) => (
                        <span key={chip} className="chip bg-brand-soft text-brand-strong ring-1 ring-brand/10">
                          {chip}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto pt-4">
                      <div className="flex items-center justify-between gap-2 border-t border-steel-200/80 pt-3">
                        <span className="font-mono text-[9px] font-medium tracking-[0.14em] text-steel-500 uppercase">
                          {service.en}
                        </span>
                        <ArrowUpRight
                          size={13}
                          strokeWidth={1.8}
                          aria-hidden="true"
                          className="text-brand/50 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand-strong"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-5 font-mono text-[9px] tracking-[0.12em] text-white/60 uppercase">
          Foto ilustrasi stok · Data kapasitas mengacu pada publikasi perusahaan (2016)
        </p>
      </div>
    </section>
  )
}
