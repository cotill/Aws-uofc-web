import { Suspense } from 'react'
import HeroScene from '../three/HeroScene'

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Three.js background */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* gradient wash so text stays readable */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-aws-ink/40 via-transparent to-aws-ink" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,153,0,0.18),transparent_55%)]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28">
        <div className="max-w-2xl">
          <span className="animate-fade-up inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-aws-orange">
            <span className="h-2 w-2 rounded-full bg-aws-orange" />
            Now accepting members for the Fall cohort
          </span>

          <h1 className="animate-fade-up mt-6 text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            Build in the <span className="text-gradient">cloud</span>,
            <br />
            together.
          </h1>

          <p className="animate-fade-up mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            The AWS Student Builder Club is a community of students who learn
            cloud computing by building real projects — from serverless apps to
            AI, hackathons and industry-recognized AWS certifications.
          </p>

          <div className="animate-fade-up mt-9 flex flex-wrap gap-4">
            <a
              href="#join"
              className="rounded-full bg-aws-orange px-7 py-3 font-semibold text-aws-ink transition-transform hover:scale-105 glow-orange"
            >
              Become a builder
            </a>
            <a
              href="#tracks"
              className="rounded-full glass px-7 py-3 font-semibold text-white transition-colors hover:border-aws-orange/60"
            >
              Explore tracks
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-slate-500">
        <div className="flex flex-col items-center gap-2 text-xs">
          <span>Scroll</span>
          <span className="h-8 w-[1.5px] animate-pulse bg-gradient-to-b from-aws-orange to-transparent" />
        </div>
      </div>
    </section>
  )
}
