import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/site'

const STATS = [
  { value: 'Since 2012', label: 'Established' },
  { value: '20 for $20', label: 'Days to start' },
  { value: 'Group', label: 'Training' },
  { value: 'Personal', label: 'Training' },
]

export function AboutSection() {
  return (
    <section id="about" className="bg-background py-16 lg:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="order-2 lg:order-1">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
            <Image
              src="/images/surefit-group.avif"
              alt="SureFit members training together on the gym floor"
              fill
              sizes="(max-width: 1024px) 90vw, 500px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
            Who we are
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            The SureFit Experience
          </h2>
          <div className="mt-6 space-y-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              SureFit Geelong was established in 2012 and has grown from strength to strength ever
              since. SureFit is a gym where people feel like they belong. The space is professional,
              supportive, intentional and designed for real people who want to build strength,
              improve fitness and train with confidence.
            </p>
            <p>
              A group training experience like no other. Purposefully varied and always progressive,
              SureFit helps you move better, build strength and train with confidence.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="rounded-lg border border-border bg-card p-4">
                <dt className="font-display text-xl font-bold uppercase text-foreground">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Start your 20 days
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
