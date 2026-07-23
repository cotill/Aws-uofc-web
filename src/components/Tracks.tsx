import { TRACKS } from '../data'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TrackIcon from './TrackIcon'

export default function Tracks() {
  return (
    <section
      id="tracks"
      className="relative border-y border-white/5 bg-aws-navy-deep/40 py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Learning tracks"
          title="Pick a path, level up fast"
          subtitle="Every track blends guided workshops, self-paced labs and a capstone project you can put on your resume."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {TRACKS.map((track, i) => (
            <Reveal key={track.title} delay={i * 120}>
              <div className="group relative h-full overflow-hidden rounded-2xl glass p-7 transition-transform hover:-translate-y-1.5">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-aws-orange/10 blur-2xl transition-opacity group-hover:opacity-100 opacity-0" />
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-aws-orange/15 text-aws-orange">
                  <TrackIcon name={track.icon} />
                </div>
                <h3 className="text-xl font-semibold">{track.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">
                  {track.blurb}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {track.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
