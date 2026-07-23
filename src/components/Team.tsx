import { TEAM } from '../data'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Team() {
  return (
    <section
      id="team"
      className="relative border-y border-white/5 bg-aws-navy-deep/40 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="The crew"
          title="Meet the exec team"
          subtitle="Students who run the club, mentor members and keep the Wi-Fi coffee flowing."
        />

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {TEAM.map((member, i) => (
            <Reveal key={member.name} delay={i * 100}>
              <div className="group flex flex-col items-center rounded-2xl glass p-7 text-center transition-transform hover:-translate-y-1">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-aws-orange to-aws-blue text-2xl font-bold text-aws-ink transition-transform group-hover:scale-105">
                  {member.initials}
                </div>
                <h3 className="mt-4 font-semibold">{member.name}</h3>
                <p className="text-sm text-aws-orange">{member.role}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
