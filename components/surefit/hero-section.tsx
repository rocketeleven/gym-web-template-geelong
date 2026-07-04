import { MapPin, ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/site'

export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-ink-foreground">
      <div className="diagonal-lines pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/80">
            <MapPin className="h-3.5 w-3.5 text-sand" />
            South Geelong, VIC
          </span>

          <h1 className="mt-6 text-balance font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
            Strength &amp; Fitness For Everyday Athletes
          </h1>

          <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-white/70 sm:text-lg">
            Group training, personal coaching and a supportive gym space designed to help you move
            better, get stronger and stay consistent.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-sand px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-sand-foreground transition-transform hover:scale-[1.03]"
            >
              Join Now
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-white/20 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
            >
              Claim 20 Days For $20
            </a>
          </div>
        </div>

        {/* Right — vertical media card (Reels format) */}
        <div className="mx-auto w-full max-w-sm lg:mx-0 lg:ml-auto">
          <div className="relative px-4 py-5 sm:px-6">
            {/* Floating badges outside / around the video frame */}
{/* Floating badges outside / around the video frame */}
<span className="absolute -left-1 top-8 z-20 w-fit rounded-full border border-white/30 bg-white/60 px-3 py-1 text-xs font-bold text-black shadow-lg backdrop-blur-md">
  💪 Strength
</span>

<span className="absolute -right-2 top-20 z-20 w-fit rounded-full border border-white/30 bg-white/60 px-3 py-1 text-xs font-bold text-black shadow-lg backdrop-blur-md">
  📍 Geelong
</span>

<span className="absolute -left-2 bottom-36 z-20 w-fit rounded-full border border-white/30 bg-white/60 px-3 py-1 text-xs font-bold text-black shadow-lg backdrop-blur-md">
  🔥 Group Training
</span>

<span className="absolute right-1 bottom-20 z-20 w-fit rounded-full bg-sand px-3 py-1 text-xs font-bold text-sand-foreground shadow-lg">
  20 days for $20
</span>

            <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <video
                src="/video/surefit-video.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/30" />

              {/* Bottom label */}
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="font-display text-lg font-bold uppercase tracking-wide text-white">
                  SureFit Training
                </p>

                <p className="text-xs text-white/70">
                  South Geelong · Strength &amp; Fitness
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}