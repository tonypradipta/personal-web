'use client'

import { FileText } from 'lucide-react'
import { profile } from '@/data/portfolio'
import { Reveal } from './motion'
import { SocialIcon } from './SocialIcon'
import { Typewriter } from './Typewriter'

const roles = ['Front-End Developer', 'Back-End Developer', 'Full-Stack Web Developer']

const socialClass = 'btn-fill flex h-11 w-11 items-center justify-center rounded-full text-mist hover:text-ink'

const symbol = 'transition-[translate,rotate] duration-700 ease-[cubic-bezier(.22,1,.36,1)]'

const code = `const tonyco = {
  role: ['Front-End', 'Full-Stack'],
  based: 'Bali',
  available: true,
}

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </main>
  )
}`

export function Hero() {
  return (
    <section id="home" className="relative bg-[radial-gradient(ellipse_at_75%_40%,#0f3d22_0%,transparent_60%)] px-5 pt-28 pb-28 sm:px-8 lg:flex lg:min-h-[calc(100svh-2rem)] lg:items-center lg:px-14 lg:pb-36">
      <div className="relative z-10 mx-auto grid w-full max-w-[1240px] items-center gap-12 md:grid-cols-[1.2fr_.8fr] lg:gap-20">
        <Reveal variant="blur">
          <ul className="-ml-2.5 mb-3 flex gap-2">
            {profile.socials.map(({ label, href }) => (
              <li key={label} className="group relative">
                {href
                  ? <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={socialClass}><SocialIcon name={label} /></a>
                  : <span className={socialClass}><SocialIcon name={label} /><span className="sr-only">{label}: link coming soon</span></span>}
                <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 translate-y-1 font-mono text-xs whitespace-nowrap text-cream opacity-0 transition-[opacity,translate] duration-300 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none">{href ? label : `${label}, soon`}</span>
              </li>
            ))}
          </ul>
          <p className="font-geist text-xs tracking-[.2em] text-mist uppercase sm:text-sm">Based in Bali</p>
          <h1 className="mt-3 font-serif text-[clamp(4rem,9.5vw,8.5rem)] leading-[.95] tracking-tight text-white">
            Hi, I&apos;m <em className="leaf-text inline-block pr-[.08em] pb-[.12em]">Tonyco.</em>
          </h1>
          <p className="mt-2 min-h-[1.4em] text-[clamp(1.125rem,1.8vw,1.5rem)] font-light tracking-wide text-zinc-100">
            <span className="sr-only">{roles.join(', ')}</span>
            <span aria-hidden="true" className="motion-safe:hidden">{roles[0]}</span>
            <span aria-hidden="true" className="motion-reduce:hidden"><Typewriter phrases={roles} cursorColor="bg-leaf" /></span>
          </p>
          <a href="/resume" className="btn-fill mt-8 inline-flex h-11 items-center gap-2.5 rounded-full bg-leaf pr-2 pl-4 text-ink">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase">Resume</span>
            <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-leaf"><FileText size={14} /></span>
          </a>
        </Reveal>

        {/* Sizes inside the card use cqw, so the symbols and the portrait keep their places at every card width. */}
        <div className="group @container relative isolate mx-auto aspect-[3/4] w-full max-w-[400px] overflow-hidden rounded-[2rem] border border-leaf/20 bg-moss">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_32%,#1b7a41,transparent_68%)]" />
          <div aria-hidden="true" className="absolute inset-0 font-mono leading-none select-none">
            <pre className="absolute inset-x-[6cqw] top-[5cqw] text-[3cqw] leading-[2] text-leaf/25">{code}</pre>
            <p className="absolute inset-x-0 top-[3cqw] flex justify-center text-[44cqw] font-semibold text-leaf">
              <span className={`${symbol} motion-safe:group-hover:-translate-x-[4cqw]`}>&lt;</span>
              <span className={`${symbol} motion-safe:group-hover:-translate-y-[2cqw]`}>/</span>
              <span className={`${symbol} motion-safe:group-hover:translate-x-[4cqw]`}>&gt;</span>
            </p>
            <p className="absolute inset-x-[5cqw] top-[45cqw] flex justify-between text-[26cqw] text-cream/80">
              <span className={`${symbol} motion-safe:group-hover:-rotate-12`}>{'{'}</span>
              <span className={`${symbol} motion-safe:group-hover:rotate-12`}>{'}'}</span>
            </p>
          </div>
          <img src={profile.photo} alt="Portrait of Tony Pradipta" width={1023} height={1387} fetchPriority="high" className="absolute top-[18cqw] left-[6cqw] h-auto w-[88cqw] max-w-none origin-bottom transition-[scale] duration-700 motion-safe:group-hover:scale-[1.03]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent via-45% to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl border border-white/10 bg-ink/90 px-5 py-4">
            <div>
              <p className="font-semibold text-white">@tonypradiptaa</p>
              <p className="text-sm text-mist">Open to collaboration</p>
            </div>
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-leaf" />
          </div>
        </div>
      </div>
    </section>
  )
}
