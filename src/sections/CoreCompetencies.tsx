import { Check } from 'lucide-react'
import { competencies } from '../data/content'
import { Reveal } from '../components/Reveal'
import { ArrowDisc, SlideHeading } from '../components/SlideMeta'

const tones = {
  light: {
    card: 'bg-surface text-navy-900 ring-1 ring-steel-200/80',
    label: 'text-navy-900',
    en: 'text-steel-500',
    value: 'text-navy-900',
    unit: 'text-brand-strong',
    divider: 'border-steel-200',
    point: 'text-steel-600',
    check: 'bg-brand-soft text-brand-strong ring-1 ring-brand/15',
    dot: 'bg-brand',
    darkArrow: false,
  },
  navy: {
    card: 'bg-navy-900 text-white',
    label: 'text-white',
    en: 'text-white/60',
    value: 'text-white',
    unit: 'text-[#ff9b9b]',
    divider: 'border-white/12',
    point: 'text-white/75',
    check: 'bg-brand text-white ring-1 ring-white/15',
    dot: 'bg-brand',
    darkArrow: true,
  },
  maroon: {
    card: 'panel-maroon text-white',
    label: 'text-white',
    en: 'text-white/65',
    value: 'text-white',
    unit: 'text-white/80',
    divider: 'border-white/15',
    point: 'text-white/80',
    check: 'bg-white/15 text-white ring-1 ring-white/20',
    dot: 'bg-white/80',
    darkArrow: true,
  },
} as const

export function CoreCompetencies() {
  return (
    <section id="kompetensi" aria-label="Core Competencies" className="page-section bg-white">
      <div className="section-inner">
        <SlideHeading title="Core Competencies" label="Kompetensi Inti" />

        <Reveal>
        <p className="mt-5 max-w-[42rem] text-[13px] leading-[1.75] text-steel-500 md:text-sm">
          Kekuatan PT Syukur Bersaudara bertumpu pada pengalaman, rekam jejak produksi, dan
          kapasitas fasilitas galangan yang terus melayani kebutuhan armada maritim.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-3.5 md:mt-10 md:grid-cols-3 md:gap-4">
        {competencies.map((item, index) => {
          const tone = tones[item.tone]
          return (
            <Reveal key={item.label} delay={index * 90} className="h-full">
              <article className={`flex h-full flex-col rounded-[26px] p-5 md:p-6 ${tone.card}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className={`flex items-center gap-2 text-sm font-bold tracking-[-0.02em] ${tone.label}`}>
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                      {item.label}
                    </p>
                    <p className={`mt-0.5 pl-3.5 font-mono text-[9px] tracking-[0.15em] uppercase ${tone.en}`}>
                      {item.en}
                    </p>
                  </div>
                  <ArrowDisc dark={tone.darkArrow} size={13} />
                </div>

                <div className="mt-7 flex items-end gap-2 md:mt-9">
                  <span
                    className={`text-[62px] leading-[0.82] font-medium tracking-[-0.06em] md:text-[66px] xl:text-[72px] ${tone.value}`}
                  >
                    {item.value}
                  </span>
                  <span className={`pb-1.5 text-[13px] font-semibold tracking-[-0.01em] ${tone.unit}`}>
                    {item.unit}
                  </span>
                </div>

                <div className={`my-5 border-t ${tone.divider}`} />

                <ul className="space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className={`mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${tone.check}`}
                      >
                        <Check size={10} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span className={`text-[12.5px] leading-[1.5] font-medium ${tone.point}`}>
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>

      <Reveal delay={120} className="relative mt-4 h-24 overflow-hidden rounded-[22px] bg-navy-900 md:mt-5 md:h-28">
        <img
          src="/images/competencies-strip.webp"
          alt="Ilustrasi deretan peti kemas di terminal pelabuhan"
          width={1900}
          height={1267}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_56%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-950/70 via-transparent to-navy-950/60"
        />
        <span className="absolute right-4 bottom-3 rounded-full border border-white/20 bg-navy-950/40 px-2.5 py-1 font-mono text-[9px] tracking-wide text-white/70 uppercase backdrop-blur-sm">
          Ilustrasi
        </span>
      </Reveal>

      <p className="mt-3 text-[10px] leading-relaxed text-steel-500">
        * Data kapasitas fasilitas (slipway 3–4 kapal, area airbag 4 barge @365 ft) mengacu pada
        publikasi perusahaan tahun 2016 dan dapat berubah sesuai kondisi operasional.
      </p>
      </div>
    </section>
  )
}
