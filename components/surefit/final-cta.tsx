import { ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/site'

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-ink-foreground lg:py-28">
      <div className="diagonal-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-balance font-display text-4xl font-bold uppercase leading-[0.95] sm:text-5xl lg:text-6xl">
          Ready To Get Stronger?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-white/70">
          Start with 20 days for $20 and experience the SureFit training environment.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-sand px-8 py-4 text-sm font-bold uppercase tracking-wide text-sand-foreground transition-transform hover:scale-[1.03]"
          >
            Join Now
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-white/10"
          >
            Ask A Question
          </a>
        </div>
      </div>
    </section>
  )
}
