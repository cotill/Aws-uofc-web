import { NAV_LINKS } from '../data'
import Logo from './Logo'

const SOCIALS = [
  { label: 'Discord', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-aws-navy-deep/60">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Logo className="h-9 w-9" />
              <span className="font-semibold">AWS Student Builder Club</span>
            </div>
            <p className="mt-4 leading-relaxed text-slate-400">
              A student-run community learning to build on the cloud. Not
              affiliated with or endorsed by Amazon Web Services, Inc.
            </p>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Explore
              </h4>
              <ul className="mt-4 space-y-2.5">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="text-slate-400 transition-colors hover:text-aws-orange"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Connect
              </h4>
              <ul className="mt-4 space-y-2.5">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="text-slate-400 transition-colors hover:text-aws-orange"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} AWS Student Builder Club</p>
          <p>Built by students, for students.</p>
        </div>
      </div>
    </footer>
  )
}
