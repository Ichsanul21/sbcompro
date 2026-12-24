import { Anchor, ArrowUpRight, ChevronUp, MapPin, Phone } from 'lucide-react'
import { closing, company } from '../data/content'
import { Reveal } from '../components/Reveal'

const archClasses = ['arch-left mt-5 h-36 sm:h-44 md:h-52 lg:h-56', 'arch-center h-44 sm:h-56 md:h-64 lg:h-72', 'arch-right mt-5 h-36 sm:h-44 md:h-52 lg:h-56']

export function Closing() {
  return (
    <section id="kontak" aria-label="Contact Us" className="relative w-full overflow-hidden bg-white">
      <div className="section-inner pt-16 pb-7 md:pt-24 md:pb-9 lg:pt-28 lg:pb-10">
        <Reveal>
        <div className="grid grid-cols-3 items-start gap-1.5 sm:gap-3 md:gap-4">
          {closing.photos.map((photo, index) => (
            <div
              key={photo.src}
              className={`relative overflow-hidden bg-navy-900 ${archClasses[index]}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover ${index === 1 ? 'object-[50%_55%]' : 'object-center'}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/25 via-transparent to-transparent"
              />
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={100} className="mx-auto mt-8 max-w-3xl text-center md:mt-10">
        <p className="kicker inline-flex items-center gap-2 text-brand-strong">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand shadow-[0_0_0_3px_rgba(244,0,1,0.14)]" />
          Contact Us
        </p>
        <h2 className="mt-3 text-[clamp(2.05rem,4.8vw,4.1rem)] leading-[1.02] font-medium tracking-[-0.055em] text-balance text-navy-900">
          {closing.heading}
        </h2>
        <p className="mt-3 text-sm font-medium text-steel-500 md:text-[15px]">
          {closing.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <a href={company.phoneHref} className="btn-primary">
            <Phone size={15} strokeWidth={2} aria-hidden="true" />
            {company.phoneDisplay}
          </a>
          <a
            href={company.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Terhubung di LinkedIn
            <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={160} className="mt-8 md:mt-10">
        <div className="grid gap-4 border-t border-steel-200/80 pt-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong ring-1 ring-brand/10">
              <MapPin size={17} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9px] font-medium tracking-[0.15em] text-steel-500 uppercase">
                Kantor Pusat
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.6] font-medium text-navy-800">
                {company.officeAddress}
              </p>
              <a
                href={company.mapsOffice}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center gap-1 text-[11px] font-semibold text-brand-strong transition hover:text-brand-dark"
              >
                Buka di Google Maps
                <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong ring-1 ring-brand/10">
              <Anchor size={17} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9px] font-medium tracking-[0.15em] text-steel-500 uppercase">
                Lokasi Galangan
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.6] font-medium text-navy-800">
                {company.shipyardAddress}
              </p>
              <a
                href={company.mapsShipyard}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center gap-1 text-[11px] font-semibold text-brand-strong transition hover:text-brand-dark"
              >
                Buka di Google Maps
                <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:col-span-2 lg:col-span-1">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand-strong ring-1 ring-brand/10">
              <Phone size={17} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-[9px] font-medium tracking-[0.15em] text-steel-500 uppercase">
                Kontak Langsung
              </p>
              <a
                href={company.phoneHref}
                className="mt-0.5 inline-flex min-h-11 items-center text-[17px] leading-tight font-bold tracking-[-0.02em] text-navy-900 transition hover:text-brand-strong"
              >
                {company.phoneDisplay}
              </a>
              <p className="mt-0.5 text-[11.5px] leading-relaxed text-steel-500">
                Untuk konsultasi proyek dan kunjungan galangan.
              </p>
              <a
                href={company.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-11 items-center gap-1 text-[11px] font-semibold text-navy-900 underline decoration-navy-900/25 underline-offset-4 transition hover:text-brand-strong"
              >
                LinkedIn PT Syukur Bersaudara
                <ArrowUpRight size={12} strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-7 flex flex-col items-center justify-between gap-4 border-t border-dashed border-steel-200 pt-5 text-center md:flex-row md:text-left">
          <a href="#top" className="flex min-h-11 items-center gap-2.5 rounded-full" aria-label="PT Syukur Bersaudara - kembali ke atas">
            <img
              src="/logo-sb.png"
              alt=""
              width={32}
              height={32}
              loading="lazy"
              className="h-8 w-8 object-contain"
            />
            <span className="leading-tight">
              <span className="block text-xs font-bold tracking-[-0.01em] text-navy-900">
                PT Syukur Bersaudara
              </span>
              <span className="block font-mono text-[9px] font-medium tracking-[0.16em] text-steel-500 uppercase">
                Shipyard &amp; Marine Services · Samarinda
              </span>
            </span>
          </a>

          <p className="max-w-md text-[10.5px] leading-relaxed text-steel-500">
            © 2026 PT Syukur Bersaudara. Seluruh hak cipta dilindungi.
          </p>

          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand-soft px-4 text-[11px] font-semibold text-brand-strong ring-1 ring-brand/15 transition hover:bg-brand-strong hover:text-white hover:ring-brand-strong"
          >
            Kembali ke atas
            <ChevronUp size={13} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </Reveal>
      </div>
    </section>
  )
}
