import { Dumbbell, Users, UserCheck, Tag } from 'lucide-react'

const ITEMS = [
  { icon: Dumbbell, label: 'Strength training' },
  { icon: Users, label: 'Group fitness' },
  { icon: UserCheck, label: 'Personal coaching' },
  { icon: Tag, label: '20 days for $20' },
]

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-secondary">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-2.5 py-5 text-center"
          >
            <Icon className="h-5 w-5 shrink-0 text-foreground" />
            <span className="text-sm font-semibold uppercase tracking-wide text-foreground sm:text-base">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
