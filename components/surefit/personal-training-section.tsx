import { Target, GraduationCap, ShieldCheck, TrendingUp, ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/site'

const FEATURES = [
  { icon: Target, title: 'Tailored to you' },
  { icon: GraduationCap, title: 'Expert coaching' },
  { icon: ShieldCheck, title: 'Build confidence and technique' },
  { icon: TrendingUp, title: 'Real results and accountability' },
]

export function PersonalTrainingSection() {
  return (
    <section id="personal-training" className="bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Personal Training
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            Personal Training For Your Goals
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">
            Personal Training at SureFit is fully customised to your goals, fitness level,
            experience and schedule. Whether you want to build strength, improve technique, move
            better, train around injuries or stay accountable, the coaching is built around you.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <div
                key={f.title}
                className="flex flex-col items-center rounded-xl border border-border bg-card p-6 text-center"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-sm font-bold uppercase tracking-wide text-foreground">
                  {f.title}
                </h3>
              </div>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Ask About Personal Training
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
