import { Users, UserCheck, Tag, ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/site'

const OPTIONS = [
  {
    icon: Users,
    title: 'Group Training',
    description:
      'Structured sessions designed to build strength, conditioning and confidence in a supportive environment. Sessions are purposefully varied, always progressive and designed to keep you consistent.',
    cta: 'Join Group Training',
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    description:
      'Fully customised coaching for your goals, needs, pace and experience. Improve technique, build confidence, manage injuries and stay accountable.',
    cta: 'Ask About PT',
  },
  {
    icon: Tag,
    title: '20 Days For $20',
    description:
      'Experience the SureFit space, coaching and community before committing. A simple way to start training and see if SureFit is right for you.',
    cta: 'Claim The Offer',
    featured: true,
  },
]

export function TrainingOptionsSection() {
  return (
    <section className="bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            Training That Fits Life
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Build a training routine that fits your life, whether you&apos;re new to training or
            ready to push your performance.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {OPTIONS.map((opt) => {
            const Icon = opt.icon
            return (
              <div
                key={opt.title}
                className={`flex flex-col rounded-2xl border p-7 ${
                  opt.featured
                    ? 'border-transparent bg-ink text-ink-foreground'
                    : 'border-border bg-card'
                }`}
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${
                    opt.featured ? 'bg-sand text-sand-foreground' : 'bg-secondary text-foreground'
                  }`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold uppercase">{opt.title}</h3>
                <p
                  className={`mt-3 flex-1 text-sm leading-relaxed ${
                    opt.featured ? 'text-white/70' : 'text-muted-foreground'
                  }`}
                >
                  {opt.description}
                </p>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold uppercase tracking-wide transition-transform hover:scale-[1.03] ${
                    opt.featured
                      ? 'bg-sand text-sand-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {opt.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
