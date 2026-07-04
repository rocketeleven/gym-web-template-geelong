'use client'

import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'

const FAQS = [
  {
    q: 'I’m new to training. Am I fit enough?',
    a: 'Yes. SureFit welcomes beginners and experienced clients. Sessions can be scaled to your level so you can build strength and fitness safely and confidently.',
  },
  {
    q: 'How do I book Group Training sessions?',
    a: 'SureFit uses the MindBody App for group training bookings and memberships. Download the app, create a free account, search for SureFit and book the session that suits you best. If you need help, contact SureFit on 0432 044 663.',
  },
  {
    q: 'How long do sessions run for?',
    a: 'Group Training sessions run for 30 or 45 minutes. Accelerate sessions are usually 30 minutes and HyperStrength sessions are 45 minutes. Personal Training sessions can run for 30, 45 or 60 minutes depending on your goals.',
  },
  {
    q: 'Do sessions run on Public Holidays?',
    a: 'Group Training timetables may change on public holidays. SureFit usually runs a limited timetable, often with a 9:30am session. Please check MindBody for the most up-to-date timetable.',
  },
  {
    q: 'Is there a late cancellation or no-show policy?',
    a: 'Group Training memberships are unlimited with no hidden late cancellation or no-show penalties. For Personal Training, more than 24 hours notice has no fee, while less than 24 hours notice may forfeit 50% of the session rate.',
  },
  {
    q: 'How do I get myself a Personal Trainer at SureFit?',
    a: 'Contact SureFit with your details and goals. The team will get in touch within 24 hours to discuss your goals, explain the process and match you with the most suitable trainer.',
  },
  {
    q: 'Do I need a membership to do Personal Training?',
    a: 'No. You can do Personal Training without a Group Training membership, and you can join Group Training without doing Personal Training.',
  },
  {
    q: 'I have an injury. Can I still train with SureFit?',
    a: 'Yes. SureFit can provide suitable alternatives for people managing injuries. The team will talk through your injury and help you train safely.',
  },
  {
    q: 'Can I use the gym outside of session times or personal training bookings?',
    a: 'At this stage SureFit is by appointment only, with access available during group sessions or booked personal training times.',
  },
  {
    q: 'Where can I park?',
    a: 'There is ample street parking on Fyans Street outside the gym, plus more parking about 30 seconds away on Crown Street.',
  },
  {
    q: 'Do you have shower and change room facilities?',
    a: 'SureFit does not currently have showers, but there are multiple bathroom facilities and change rooms onsite.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="faq" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-balance font-display text-3xl font-bold uppercase leading-tight sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-foreground">{faq.q}</span>
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5">
                    <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
