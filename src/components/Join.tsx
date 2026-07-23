import { useState } from 'react'
import Reveal from './Reveal'

export default function Join() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSent(true)
    setEmail('')
  }

  return (
    <section id="join" className="relative mx-auto max-w-7xl px-6 py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-aws-orange/20 bg-gradient-to-br from-aws-navy to-aws-navy-deep p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-aws-orange/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-aws-blue/20 blur-3xl" />

          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl">
              Ready to start building?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
              Membership is free. Drop your email and we'll send you the
              onboarding guide, Discord invite and the next event details.
            </p>

            {sent ? (
              <div className="mx-auto mt-8 max-w-md rounded-xl border border-aws-orange/40 bg-aws-orange/10 px-6 py-4 text-aws-orange">
                You're in! Check your inbox for next steps. 🎉
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  className="flex-1 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-white placeholder:text-slate-500 focus:border-aws-orange focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-aws-orange px-7 py-3 font-semibold text-aws-ink transition-transform hover:scale-105"
                >
                  Join free
                </button>
              </form>
            )}

            <p className="mt-4 text-sm text-slate-500">
              Open to all majors and skill levels. No spam, ever.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
