import { MapPin, Phone, Mail, Navigation } from 'lucide-react'
import { SITE, WHATSAPP_LINK } from '@/lib/site'

export function LocationSection() {
  return (
    <section id="contact" className="bg-secondary py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-stretch gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="flex flex-col justify-center">
          <h2 className="text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            Find Us In South Geelong
          </h2>

          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            SureFit Training is located at {SITE.address}.
          </p>

          <ul className="mt-8 space-y-4">
            <li className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card text-foreground">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="text-sm text-foreground">{SITE.address}</span>
            </li>

            <li className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card text-foreground">
                <Phone className="h-5 w-5" />
              </span>
              <a
                href={`tel:${SITE.phone.replace(/\s/g, '')}`}
                className="text-sm text-foreground hover:underline"
              >
                {SITE.phone}
              </a>
            </li>

            <li className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card text-foreground">
                <Mail className="h-5 w-5" />
              </span>
              <a
                href={`mailto:${SITE.email}`}
                className="text-sm text-foreground hover:underline"
              >
                {SITE.email}
              </a>
            </li>
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={SITE.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <Navigation className="h-4 w-4" />
              Get Directions
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03]"
            >
              Join Now
            </a>
          </div>
        </div>

        {/* Dark map-style placeholder card */}
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-border bg-ink text-ink-foreground">
          <div className="diagonal-lines pointer-events-none absolute inset-0" aria-hidden="true" />

          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
            style={{
              backgroundImage:
                'linear-gradient(oklch(1 0 0 / 0.08) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 0.08) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative flex h-full flex-col items-center justify-center p-8 text-center">
            <div className="relative flex items-center justify-center">
              <span className="absolute h-20 w-20 rounded-full bg-sand/20 animate-ping" />
              <span className="absolute h-16 w-16 rounded-full bg-sand/20 animate-pulse" />

              <span className="relative z-10 inline-flex h-14 w-14 animate-bounce items-center justify-center rounded-full bg-sand text-sand-foreground shadow-xl shadow-sand/20">
                <MapPin className="h-7 w-7" />
              </span>
            </div>

            <p className="mt-5 font-display text-2xl font-bold uppercase">
              SureFit Training
            </p>

            <p className="mt-2 text-sm text-white/70">{SITE.address}</p>

            <a
              href={SITE.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Navigation className="h-4 w-4" />
              Open in Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}