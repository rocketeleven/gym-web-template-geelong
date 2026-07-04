import Image from 'next/image'
import { Zap, Dumbbell } from 'lucide-react'

const FEATURES = [
  {
    icon: Zap,
    title: 'Accelerate',
    description:
      'High-output, scalable sessions including Burn, Condition, Endure, Rumble and Challenger. These sessions are condensed, fast-paced and designed to improve fitness and conditioning.',
  },
  {
    icon: Dumbbell,
    title: 'HyperStrength',
    description:
      'Premium group strength training in capped groups. Purposeful and progressive training designed to build strength, sculpt muscle, boost confidence and create strong bodies.',
  },
]

export function GroupTrainingSection() {
  return (
    <section id="group-training" className="relative overflow-hidden bg-ink py-16 text-ink-foreground lg:py-24">
      <div className="diagonal-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-sand">
            Group Training
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            Group Training Built For Progress
          </h2>
          <p className="mt-6 text-pretty leading-relaxed text-white/70">
            SureFit group training brings energy, accountability and structure to your week.
            Sessions are designed to be scalable, focused and progressive so you can build fitness,
            strength and confidence at your own pace.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => {
              const Icon = f.icon
              return (
                <div key={f.title} className="rounded-xl border border-white/10 bg-white/5 p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-sand text-sand-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold uppercase">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{f.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10">
            <Image
              src="/images/surefit-deadlift.png"
              alt="SureFit athlete lifting during a group strength session"
              fill
              sizes="(max-width: 1024px) 90vw, 450px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
