'use client'

import type { PointerEvent } from 'react'
import { FileText } from 'lucide-react'
import { profile } from '@/data/portfolio'
import { FloatingCode } from './FloatingCode'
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

// The card leans toward the mouse and the light behind the portrait follows it. The styles read these variables.
function followMouse(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== 'mouse') return
  const { left, top, width, height } = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - left) / width
  const y = (e.clientY - top) / height
  const { style } = e.currentTarget
  style.setProperty('--light-x', `${x * 100}%`)
  style.setProperty('--light-y', `${y * 100}%`)
  style.setProperty('--tilt-x', `${(0.5 - y) * 12}deg`)
  style.setProperty('--tilt-y', `${(x - 0.5) * 12}deg`)
}

function levelCard(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.removeProperty('--tilt-x')
  e.currentTarget.style.removeProperty('--tilt-y')
}

export function Hero() {
  return (
    <section id="home" className="relative bg-[radial-gradient(ellipse_at_75%_40%,#0f3d22_0%,transparent_60%)] px-5 pt-28 pb-28 sm:px-8 lg:flex lg:min-h-[calc(100svh-2rem)] lg:items-center lg:px-14 lg:pb-36">
      <FloatingCode />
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
          <h1 className="mt-3 font-serif text-[clamp(4rem,8vw,7rem)] leading-[.95] tracking-tight text-white">
            Hello World,<br /><em className="leaf-text inline-block pr-[.08em] pb-[.12em]">Tonyco</em> here.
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
        <div onPointerMove={followMouse} onPointerLeave={levelCard} className="group relative isolate mx-auto w-full max-w-[400px]">
        <div aria-hidden="true" className="pointer-events-none absolute -inset-10 -z-10 bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,50%),rgb(74_222_128/.35),transparent_38%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
        <div className="@container relative isolate aspect-[3/4] overflow-hidden rounded-[2rem] border border-leaf/20 bg-moss transition-[transform,border-color] duration-300 ease-out group-hover:border-leaf/60 motion-safe:[transform:perspective(900px)_rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))] motion-reduce:transition-none">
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
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_var(--light-x,50%)_var(--light-y,35%),rgb(243_235_221/.6),rgb(74_222_128/.35)_16%,transparent_36%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none" />
          <img src={profile.photo} alt="Portrait of Tony Pradipta" width={1088} height={1453} fetchPriority="high" className="absolute top-[14cqw] left-[9cqw] h-auto w-[82cqw] max-w-none origin-bottom transition-[scale] duration-700 motion-safe:group-hover:scale-[1.03]" />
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
      </div>
    </section>
  )
}
