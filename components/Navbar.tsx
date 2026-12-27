'use client'

import { useRef, useState, type CSSProperties } from 'react'
import { usePathname } from 'next/navigation'
import { useMotionValueEvent, useScroll } from 'framer-motion'
import { Plus } from 'lucide-react'
import { profile } from '@/data/portfolio'

const links = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Projects', href: '/projects' },
  { label: 'Contact', href: '/#contact' },
]

const pill = 'btn-fill flex h-11 items-center gap-2.5 rounded-full bg-cream pr-2 pl-4 text-ink before:bg-leaf lg:h-10 lg:pr-1.5'

// Both buttons share this. In the open menu, CSS rolls the label to "Close" and turns the plus into a cross.
function PillContent() {
  return (
    <>
      <span aria-hidden="true" className="h-4 overflow-hidden font-mono text-xs leading-4 font-semibold tracking-widest uppercase">
        <span className="menu-label flex flex-col"><span>Menu</span><span>Close</span></span>
      </span>
      <span aria-hidden="true" className="flex h-7 w-7 items-center justify-center rounded-full bg-ink text-cream"><Plus size={16} strokeWidth={2.5} className="menu-icon" /></span>
    </>
  )
}

export function Logo() {
  return (
    <a href="/#home" aria-label="Tonyco, home" className="group flex items-center gap-2 sm:gap-3">
      <span className="flex h-11 w-11 items-center justify-center rounded-full border border-leaf/25 bg-moss transition-[rotate,border-color] duration-300 group-hover:border-leaf motion-safe:group-hover:-rotate-12">
        <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="logoT" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop stopColor="#a7f3c0" />
              <stop offset="45%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#22a355" />
            </linearGradient>
            <linearGradient id="logoC" x1="0" y1="13" x2="0" y2="87" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1b7a40" />
              <stop offset="100%" stopColor="#22a355" />
            </linearGradient>
          </defs>
          <path d="M78 74A37 37 0 1 1 78 26" stroke="url(#logoC)" strokeWidth="11" />
          <path d="M34 32H94L86 44H63V76L50 68V44H34Z" fill="url(#logoT)" />
        </svg>
      </span>
      <span className="flex h-11 items-center rounded-full border border-leaf/25 bg-ink/60 px-3 font-mono text-[11px] font-medium tracking-wide text-zinc-100 uppercase transition-colors duration-300 group-hover:border-leaf group-hover:text-leaf sm:px-4 sm:text-xs sm:tracking-widest">Tonyco<span className="whitespace-pre max-[359px]:hidden"> / Portfolio</span></span>
    </a>
  )
}

// The projects pages and the resume have a plain top bar instead of the Menu button.
function TopBar({ label, href, current }: { label: string; href: string; current: 'page' | 'true' }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-leaf/15 bg-ink/95 px-5 py-3 sm:px-8">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between max-sm:[&_a>span:last-child]:hidden">
        <Logo />
        <nav aria-label="Main">
          <ul className="flex gap-6 font-mono text-xs font-semibold tracking-widest uppercase sm:gap-8">
            <li><a href="/#home" className="link-line block py-3.5 text-mist hover:text-leaf">Home</a></li>
            <li><a href={href} aria-current={current} className="block py-3.5 text-white underline decoration-cream underline-offset-8">{label}</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const menu = useRef<HTMLDialogElement>(null)
  const close = () => menu.current?.close()
  // The Menu button leaves on the way down and returns on the way up. It always shows near the top of the page.
  const [hidden, setHidden] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (y) => setHidden(y > 80 && y > (scrollY.getPrevious() ?? y)))
  const extras = [{ label: 'Resume', href: '/resume' }, ...profile.socials.filter((social) => social.href)]

  if (pathname.startsWith('/projects')) return <TopBar label="Projects" href="/projects" current={pathname === '/projects' ? 'page' : 'true'} />
  if (pathname === '/resume') return <TopBar label="Resume" href="/resume" current="page" />

  return (
    <header>
      <div className="absolute top-6 left-5 z-40 sm:left-8 lg:top-10 lg:left-14"><Logo /></div>

      <button type="button" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()} className={`${pill} fixed top-6 right-5 z-50 transition-[translate,scale,color] duration-300 focus-visible:translate-y-0 motion-reduce:transition-none sm:right-8 lg:top-[42px] lg:right-14 ${hidden ? '-translate-y-24' : ''}`}>
        <PillContent />
      </button>

      {/* The dialog covers the screen, so its button sits exactly on the Menu button. A click on the dialog itself is a click outside the panel. */}
      <dialog ref={menu} data-lenis-prevent aria-label="Menu" onClick={(e) => { if (e.target === e.currentTarget) close() }} className="menu-panel">
        <button type="button" aria-label="Close menu" onClick={close} className={`${pill} absolute top-6 right-5 z-10 sm:right-8 lg:top-[42px] lg:right-14`}>
          <PillContent />
        </button>
        <div aria-hidden="true" className="menu-sheet bg-cream" style={{ '--delay': '0s' } as CSSProperties} />
        <div aria-hidden="true" className="menu-sheet bg-[#1b7a41]" style={{ '--delay': '.1s' } as CSSProperties} />
        <div className="menu-sheet overflow-y-auto bg-[linear-gradient(160deg,#0b1a11,#060907_60%)]" style={{ '--delay': '.2s' } as CSSProperties}>
        <div className="flex min-h-full flex-col justify-between gap-12 px-6 pt-28 pb-10 sm:px-16 lg:pt-32">
          <nav aria-label="Main">
            <ul className="group/menu text-[clamp(2.25rem,min(11vw,9vh),5.25rem)] leading-[1.08] font-semibold tracking-[-0.055em] [word-spacing:.12em] text-cream uppercase">
              {links.map(({ label, href }, i) => (
                <li key={href}>
                  <a href={href} onClick={close} className="group flex items-start justify-between gap-4 transition-[opacity,color] duration-300 group-hover/menu:opacity-40 hover:text-leaf hover:opacity-100!">
                    <span className="overflow-hidden transition-[translate] duration-300 motion-safe:group-hover:translate-x-4"><span className="menu-item block" style={{ '--delay': `${0.4 + i * 0.09}s` } as CSSProperties}>{label}</span></span>
                    <span aria-hidden="true" className="menu-fade mt-2 font-mono text-xs leading-none font-normal tracking-widest text-mist group-hover:text-leaf">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="menu-fade">
            <p className="font-mono text-xs tracking-widest text-mist uppercase">Socials</p>
            <ul className="mt-3 flex flex-wrap gap-x-6 text-sm font-medium text-zinc-200 uppercase">
              {extras.map(({ label, href }) => <li key={label}><a href={href} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer" onClick={close} className="link-line block py-3 hover:text-leaf">{label}</a></li>)}
            </ul>
          </div>
        </div>
        </div>
      </dialog>
    </header>
  )
}
