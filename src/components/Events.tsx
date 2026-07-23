import { EVENTS } from '../data'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Events() {
  return (
    <section id="events" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHeading
        eyebrow="What's happening"
        title="Upcoming events"
        subtitle="Weekly workshops, hack nights and guest talks — all free for members."
      />

      <div className="mt-16 space-y-4">
        {EVENTS.map((ev, i) => (
          <Reveal key={ev.title} delay={i * 90}>
            <div className="group flex flex-col gap-4 rounded-2xl glass p-6 transition-colors hover:border-aws-orange/40 sm:flex-row sm:items-center">
              <div className="flex w-full items-center justify-center rounded-xl bg-aws-orange/10 py-3 text-aws-orange sm:w-24 sm:flex-col sm:py-4">
                <span className="text-lg font-bold sm:text-2xl">
                  {ev.date.split(' ')[1]}
                </span>
                <span className="ml-2 text-sm uppercase tracking-wide sm:ml-0">
                  {ev.date.split(' ')[0]}
                </span>
              </div>

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-lg font-semibold">{ev.title}</h3>
                  <span className="rounded-full border border-aws-blue/30 bg-aws-blue/10 px-3 py-0.5 text-xs font-medium text-aws-blue">
                    {ev.type}
                  </span>
                </div>
                <p className="mt-1.5 text-slate-400">{ev.desc}</p>
              </div>

              <span className="text-aws-orange opacity-0 transition-opacity group-hover:opacity-100">
                {'\u2192'}
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
