import { STATS } from '../data'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const PILLARS = [
  {
    title: 'Learn by building',
    body: 'Hands-on labs and workshops over slides. You leave every session having deployed something real.',
  },
  {
    title: 'Get certified',
    body: 'Structured study groups and free practice exams to help you earn AWS certifications while in school.',
  },
  {
    title: 'Launch your career',
    body: 'Resume reviews, mock interviews and direct intros to recruiters from AWS partner companies.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28">
      <SectionHeading
        eyebrow="Who we are"
        title="A launchpad for student cloud builders"
        subtitle="We turn curiosity about the cloud into shipped projects, certifications and careers — no experience required to start."
      />

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 120}>
            <div className="h-full rounded-2xl glass p-7 transition-transform hover:-translate-y-1">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-aws-orange/15 text-aws-orange">
                <span className="text-lg font-bold">{i + 1}</span>
              </div>
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{p.body}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="mt-14 grid grid-cols-2 gap-6 rounded-3xl glass p-8 sm:p-10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-4xl font-bold text-gradient sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
