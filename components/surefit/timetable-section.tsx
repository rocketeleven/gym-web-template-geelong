import { ArrowRight } from 'lucide-react'
import { WHATSAPP_LINK } from '@/lib/site'

const TIME_SLOTS = ['6:00 AM', '6:30 AM', '9:30 AM', '5:30 PM', '6:00 PM']

// Weekday grid keyed by time slot
const WEEK: Record<string, Record<string, string>> = {
  MON: {
    '6:00 AM': 'HyperStrength',
    '6:30 AM': '-',
    '9:30 AM': '-',
    '5:30 PM': 'Endure',
    '6:00 PM': 'HyperStrength',
  },
  TUE: {
    '6:00 AM': 'Burn / HyperSL',
    '6:30 AM': 'Condition',
    '9:30 AM': 'Burn',
    '5:30 PM': 'Condition',
    '6:00 PM': 'HyperStrength',
  },
  WED: {
    '6:00 AM': 'HyperStrength',
    '6:30 AM': '-',
    '9:30 AM': 'Condition',
    '5:30 PM': 'Challenger / HyperSL',
    '6:00 PM': '-',
  },
  THU: {
    '6:00 AM': 'Condition / HyperSL',
    '6:30 AM': 'Endure',
    '9:30 AM': 'Burn',
    '5:30 PM': 'Burn',
    '6:00 PM': 'HyperStrength',
  },
  FRI: {
    '6:00 AM': 'HyperStrength',
    '6:30 AM': '-',
    '9:30 AM': '-',
    '5:30 PM': '-',
    '6:00 PM': '-',
  },
}

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'] as const

const SATURDAY = [
  { time: '8:00 AM', session: 'Burn' },
  { time: '8:30 AM', session: 'HyperStrength' },
]

function SessionCell({ value }: { value: string }) {
  if (value === '-') {
    return <span className="text-muted-foreground/40">—</span>
  }
  return <span className="font-semibold text-foreground">{value}</span>
}

export function TimetableSection() {
  return (
    <section id="timetable" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            Group Training Timetable
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Choose a session that fits your routine. Group Training sessions usually run for 30 or
            45 minutes.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mt-12 hidden overflow-hidden rounded-2xl border border-border lg:block">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-ink text-ink-foreground">
                <th className="p-4 text-left font-display text-base font-bold uppercase tracking-wide">
                  Time
                </th>
                {DAYS.map((day) => (
                  <th
                    key={day}
                    className="p-4 text-center font-display text-base font-bold uppercase tracking-wide"
                  >
                    {day}
                  </th>
                ))}
                <th className="bg-sand p-4 text-center font-display text-base font-bold uppercase tracking-wide text-sand-foreground">
                  SAT
                </th>
              </tr>
            </thead>
            <tbody>
              {TIME_SLOTS.map((slot, i) => (
                <tr key={slot} className={i % 2 === 0 ? 'bg-card' : 'bg-secondary'}>
                  <td className="p-4 font-semibold text-foreground">{slot}</td>
                  {DAYS.map((day) => (
                    <td key={day} className="p-4 text-center">
                      <SessionCell value={WEEK[day][slot]} />
                    </td>
                  ))}
                  {/* Saturday: only fill the first two rows */}
                  <td className="border-l border-border p-4 text-center">
                    {i === 0 ? (
                      <span className="font-semibold text-foreground">
                        8:00 AM · Burn
                      </span>
                    ) : i === 1 ? (
                      <span className="font-semibold text-foreground">
                        8:30 AM · HyperStrength
                      </span>
                    ) : (
                      <span className="text-muted-foreground/40">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards by day */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:hidden">
          {DAYS.map((day) => (
            <div key={day} className="rounded-xl border border-border bg-card p-5">
              <h3 className="font-display text-lg font-bold uppercase text-foreground">{day}</h3>
              <ul className="mt-3 divide-y divide-border">
                {TIME_SLOTS.map((slot) => (
                  <li key={slot} className="flex items-center justify-between py-2 text-sm">
                    <span className="text-muted-foreground">{slot}</span>
                    <SessionCell value={WEEK[day][slot]} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {/* Saturday card */}
          <div className="rounded-xl border-2 border-sand bg-card p-5">
            <h3 className="font-display text-lg font-bold uppercase text-foreground">SAT</h3>
            <ul className="mt-3 divide-y divide-border">
              {SATURDAY.map((s) => (
                <li key={s.time} className="flex items-center justify-between py-2 text-sm">
                  <span className="text-muted-foreground">{s.time}</span>
                  <span className="font-semibold text-foreground">{s.session}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 text-center">
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            Join A Session
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
