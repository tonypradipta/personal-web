'use client'

import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { AnimatePresence, easeOut, motion, useMotionValue, useMotionValueEvent, transform, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { ArrowUpRight, Mail, Send } from 'lucide-react'
import { experience, profile, systems } from '@/data/portfolio'
import type { ExperienceItem, Project } from '@/types'
import { FloatingCode } from './FloatingCode'
import { LocalTime } from './LocalTime'
import { Reveal } from './motion'
import { ProjectGallery } from './ProjectGallery'
import { WebsitesGrid } from './Websites'

const shell = 'mx-auto w-full max-w-[1240px]'

// *word* marks a highlighted word.
const statement = 'I build *modern* *interfaces* through code, design, and continuous learning, connecting technology with *real* *user* *needs.*'.split(' ')

// Reveal timing in seconds: words one by one, then the tools row.
const wordStagger = 0.07
const revealDuration = 0.7
const toolsDelay = statement.length * wordStagger + 0.3

const wordVariants = { hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0 } }

const stickyPanel = 'sticky top-[min(0px,calc(100svh-var(--panel-height)))]'

// Keeps the bottom of a panel in place while the next section slides over it. CSS cannot read the panel's own height.
function useStickyPanel() {
  const panel = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = panel.current
    if (!el) return
    const observer = new ResizeObserver(() => el.style.setProperty('--panel-height', `${el.offsetHeight}px`))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return panel
}

export function About() {
  const section = useRef<HTMLDivElement>(null)
  const panel = useStickyPanel()
  const [covered, setCovered] = useState(false)
  const reduced = useReducedMotion()
  const { scrollY } = useScroll()
  const curve = useTransform(scrollY, [0, 680], [0.65, 1.5])

  const checkCovered = () => {
    const el = section.current
    if (!el) return
    const { top } = el.getBoundingClientRect()
    // 120px: the curve rises about that far above the section at the screen edges,
    // so from here on the dark background fills the whole viewport.
    setCovered(top <= 120)
  }
  useMotionValueEvent(scrollY, 'change', checkCovered)
  useEffect(checkCovered, [])

  const state = covered ? 'shown' : 'hidden'
  const duration = reduced ? 0 : revealDuration
  return (
    <>
    {/* Link target and scroll marker. It stays put, unlike the sticky panel. */}
    <div ref={section} id="about" />
    <section ref={panel} className={`${stickyPanel} flex min-h-svh flex-col justify-center bg-moss py-24`}>
      {/* Curved top edge that swells over the hero while scrolling */}
      <motion.div aria-hidden="true" style={{ scaleY: reduced ? 1 : curve }} className="pointer-events-none absolute inset-x-[-15%] -top-[124px] will-change-transform h-[180px] rounded-[50%] border-t border-leaf/25 bg-moss" />
      <FloatingCode />
      <h2 className="sr-only">About</h2>
      <motion.p initial="hidden" animate={state} variants={{ shown: { transition: { staggerChildren: reduced ? 0 : wordStagger } } }} className="relative mx-auto max-w-5xl px-5 text-center text-balance text-[clamp(1.75rem,4.4vw,3.75rem)] leading-[1.2] font-geist font-normal tracking-[-0.04em] sm:px-8">
        {statement.map((word, i) => (
          <Fragment key={i}>
            <motion.span variants={wordVariants} transition={{ duration, ease: 'easeOut' }} className={`inline-block ${word.startsWith('*') ? 'font-semibold text-leaf' : 'text-zinc-200'}`}>{word.replaceAll('*', '')}</motion.span>{' '}
          </Fragment>
        ))}
      </motion.p>
      <motion.div initial="hidden" animate={state} variants={wordVariants} transition={{ duration, delay: covered && !reduced ? toolsDelay : 0, ease: 'easeOut' }} className="relative">
        <Tools />
      </motion.div>
    </section>
    </>
  )
}

const frontEndTools = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer', 'Figma']
const backEndTools = ['Laravel', 'PHP', 'MySQL', 'PostgreSQL', 'Supabase']

function Tools() {
  return (
    <div className={`${shell} mt-16 grid gap-3 px-5 sm:px-8 lg:mt-24`}>
      <ToolsRow label="Front-end tools" tools={frontEndTools} />
      <ToolsRow label="Back-end tools" tools={backEndTools} reverse />
    </div>
  )
}

// `reverse` moves the row from left to right.
function ToolsRow({ label, tools, reverse = false }: { label: string; tools: string[]; reverse?: boolean }) {
  return (
    <div className="min-w-0">
      <p className="sr-only">{label}: {tools.join(', ')}</p>
      <div aria-hidden="true" className="marquee-mask overflow-hidden border-y border-leaf/20 py-5">
        <div className="marquee-track flex w-max" style={reverse ? { animationDirection: 'reverse' } : undefined}>
          {Array.from({ length: 6 }, () => tools).flat().map((tool, i) => (
            <span key={i} className="flex items-center transition-colors hover:text-leaf text-sm font-semibold tracking-[.2em] whitespace-nowrap uppercase text-zinc-200">
              {tool}<span className="mx-7 text-leaf">/</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function Placeholder({ label, number }: { label: string; number: number }) {
  return (
    <div className="flex h-full w-full flex-col justify-between transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-[1.035] bg-gradient-to-br from-[#1b7a41] to-[#08140d] p-6">
      <span aria-hidden="true" className="font-mono text-4xl leading-none font-semibold text-white">0{number}</span>
      <span className="text-sm text-white">{label}</span>
    </div>
  )
}

// Pinned scroll on desktop, in px: the big word holds alone, the cards rise, then the row slides sideways.
const wordHold = 400
const riseLength = 900
const slideStart = 1500
const slidePerCard = 1000
// How long the last card holds the page the first time it is reached, in ms.
const lastCardHold = 1000

type ExperienceCardProps = { item: ExperienceItem; index: number; progress: MotionValue<number>; pinLength: number; pinned: boolean; reduced: boolean | null }

const photoTint = 'absolute inset-0 max-lg:opacity-45 transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] [clip-path:inset(0)] group-hover:[clip-path:inset(0_0_100%_0)] motion-reduce:transition-none'

function ExperienceCard({ item, index, progress, pinLength, pinned, reduced }: ExperienceCardProps) {
  const ref = useRef<HTMLElement>(null)
  // Cards after the second start off screen, so they share its timing.
  const start = wordHold + Math.min(index, 1) * 300
  const pinnedRise = transform([start / pinLength, (start + riseLength) / pinLength], [0, 1], { ease: easeOut })
  const { scrollYProgress: stackedRise } = useScroll({ target: ref, offset: ['start end', 'start 0.55'] })
  // Read both scroll values directly. Through a chain of useTransform, framer-motion drops the last update after a big jump.
  const rise = useTransform(() => {
    const values = [pinnedRise(progress.get()), stackedRise.get()]
    return reduced ? 1 : values[pinned ? 0 : 1]
  })
  // No upward move in the swipe row: its scroll container would cut the cards off.
  const y = useTransform(() => pinned ? (1 - rise.get()) * 120 : 0)
  const scale = useTransform(rise, [0, 1], [0.92, 1])
  const alt = `${item.role}${item.company ? ` at ${item.company}` : ''}`

  return (
    <motion.article ref={ref} style={{ opacity: rise, y, scale }} className="group grid w-[90%] shrink-0 snap-center grid-rows-[1fr_auto] overflow-hidden rounded-2xl bg-cream will-change-transform text-ink md:grid-cols-[1.3fr_.95fr] md:grid-rows-none motion-safe:lg:w-[80%]">
      <div className="flex flex-col p-5 sm:p-8 lg:p-10">
        <h3 className="text-[clamp(1.75rem,3.5vw,3.4rem)] leading-none font-bold tracking-[-0.055em] uppercase transition-[translate,color] duration-500 group-hover:text-[#1b7a41] motion-safe:group-hover:translate-x-2">{item.role}</h3>
        {item.company && <p className="mt-5 font-bold tracking-wider uppercase">{item.company}</p>}
        <p className="mt-5 max-w-xl text-[#3d3a30] md:mt-auto md:pt-8 lg:leading-7">{item.description}</p>
      </div>
      <div className={`relative isolate overflow-hidden bg-gradient-to-br from-[#1b7a41] to-[#08140d] text-white md:aspect-auto md:min-h-72 ${item.images ? 'aspect-[8/9]' : 'aspect-[4/3]'}`}>
        {item.images && (
          <div className="absolute inset-0 grid auto-rows-fr gap-1 bg-cream">
            {item.images.map((src, i) => (
              <div key={src} className="relative overflow-hidden">
                <img src={src} alt={`${alt}, photo ${i + 1}`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-[1.035]" />
              </div>
            ))}
          </div>
        )}
        {/* The color blend turns the photo green but keeps its light and shadow. Touch screens have no hover, so the photo keeps its tint there, lighter on small screens. */}
        {item.images && <div aria-hidden="true" className={`${photoTint} bg-gradient-to-br from-leaf to-[#1b7a41] mix-blend-color`} />}
        {item.images && <div aria-hidden="true" className={`${photoTint} bg-gradient-to-tr from-[#08341a]/75 via-[#1b7a41]/35 to-leaf/20`} />}
        {item.images && <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/.7),transparent_22%,transparent_82%,rgb(0_0_0/.5))]" />}
        <span aria-hidden="true" className="absolute top-6 right-7 font-mono text-4xl leading-none font-semibold transition-colors duration-300 group-hover:text-leaf">0{index + 1}</span>
        <div className="absolute bottom-6 left-7">
          {!item.images && <p className="text-sm">Photo coming soon</p>}
          <p className="mt-1 font-mono font-semibold tracking-widest">{item.year}</p>
        </div>
      </div>
    </motion.article>
  )
}

export function Experience() {
  const section = useStickyPanel()
  const start = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  const [current, setCurrent] = useState(0)
  const reduced = useReducedMotion()
  const distance = useMotionValue(0)
  const pinLength = slideStart + (experience.length - 1) * slidePerCard + 200

  // 'end 2': on desktop the last 100svh of this section is where Projects slides over it.
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end 2'] })
  const slide = transform([slideStart / pinLength, (pinLength - 200) / pinLength], [0, 1])
  const x = useTransform(() => -slide(scrollYProgress.get()) * distance.get())

  // The first time through, scrolling cannot pass the last card: it stops there briefly, then goes on to Projects.
  // Links, Tab and a restored scroll position may still pass.
  const lenis = useLenis()
  const { scrollY } = useScroll()
  const seenLastCard = useRef(false)
  const mayPass = useRef(true)
  const holdTimer = useRef<ReturnType<typeof setTimeout>>(undefined)
  useMotionValueEvent(scrollY, 'change', (current) => {
    const el = section.current
    if (!el || !lenis || !pinned || seenLastCard.current || mayPass.current) return
    const lastCard = el.getBoundingClientRect().top + window.scrollY + pinLength - 200
    if (current < lastCard || (scrollY.getPrevious() ?? current) > lastCard) return
    seenLastCard.current = true
    lenis.stop()
    lenis.scrollTo(lastCard, { immediate: true, force: true })
    holdTimer.current = setTimeout(() => lenis.start(), lastCardHold)
  })
  useEffect(() => {
    const onScrollInput = () => { mayPass.current = false }
    const onKey = (e: KeyboardEvent) => { mayPass.current = e.key === 'Tab' }
    const onClick = (e: MouseEvent) => { if ((e.target as Element).closest('a')) mayPass.current = true }
    window.addEventListener('wheel', onScrollInput, { passive: true })
    window.addEventListener('touchmove', onScrollInput, { passive: true })
    window.addEventListener('pointerdown', onScrollInput)
    window.addEventListener('keydown', onKey)
    window.addEventListener('click', onClick, true)
    return () => {
      window.removeEventListener('wheel', onScrollInput)
      window.removeEventListener('touchmove', onScrollInput)
      window.removeEventListener('pointerdown', onScrollInput)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('click', onClick, true)
    }
  }, [])
  // Never leave the page locked if this section unmounts during the hold.
  useEffect(() => () => {
    clearTimeout(holdTimer.current)
    lenis?.start()
  }, [lenis])

  const { scrollYProgress: entering } = useScroll({ target: start, offset: ['start end', 'start start'] })
  const wordScale = useTransform(entering, [0, 1], [0.78, 1])

  // The swipe row, used wherever the section is not pinned.
  const last = experience.length - 1
  const onSwipe = () => {
    const el = track.current
    if (el && el.scrollWidth > el.clientWidth) setCurrent(Math.round(el.scrollLeft / (el.scrollWidth - el.clientWidth) * last))
  }
  const showCard = (i: number) => {
    const el = track.current
    el?.scrollTo({ left: (el.scrollWidth - el.clientWidth) * i / last, behavior: reduced ? 'instant' : 'smooth' })
  }

  // Same condition as the motion-safe:lg classes below. The swipe row scrolls by itself, so distance stays 0 there.
  useEffect(() => {
    const el = track.current
    if (!el) return
    const query = window.matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)')
    const updateDistance = () => distance.set(query.matches ? el.scrollWidth - el.clientWidth : 0)
    const updatePinned = () => { setPinned(query.matches); updateDistance() }
    updatePinned()
    query.addEventListener('change', updatePinned)
    const observer = new ResizeObserver(updateDistance)
    observer.observe(el)
    return () => {
      query.removeEventListener('change', updatePinned)
      observer.disconnect()
    }
    // last: measure again when a card is added, or the row stops at the old last card.
  }, [distance, last])

  return (
    <>
    {/* Link target and start marker. It stays put, unlike the section, which is sticky on small screens so Projects slides over it. */}
    <div ref={start} id="experience" />
    <section ref={section} style={{ '--pin': `${pinLength}px` } as CSSProperties} className="relative max-lg:sticky max-lg:top-[min(0px,calc(100svh-var(--panel-height)))] rounded-t-[2rem] border-t border-leaf/30 bg-[linear-gradient(#0f2a1a,#0b1a11_40rem)] px-5 py-20 shadow-[0_-24px_60px_rgb(0_0_0/.45)] sm:px-8 lg:rounded-t-[2.5rem] motion-safe:max-lg:pt-0 motion-safe:lg:h-[calc(200svh+var(--pin))] motion-safe:lg:py-0">
      <div className="motion-safe:lg:sticky motion-safe:lg:top-0 motion-safe:lg:flex motion-safe:lg:h-svh motion-safe:lg:flex-col motion-safe:lg:pt-16 motion-safe:lg:pb-8">
        {/* On small screens the word fills the first screen and stays there while the heading and cards scroll up over it. */}
        <motion.div aria-hidden="true" style={reduced ? undefined : { scale: wordScale, opacity: entering }} className="pointer-events-none -mx-5 flex h-[45svh] motion-safe:max-lg:sticky motion-safe:max-lg:top-0 motion-safe:max-lg:h-svh items-center justify-center text-[17vw] leading-none font-bold tracking-[-0.075em] text-leaf/10 uppercase select-none will-change-transform sm:-mx-8 motion-safe:lg:absolute motion-safe:lg:inset-0 motion-safe:lg:mx-0 motion-safe:lg:h-auto">
          Experience
        </motion.div>
        <div className={`${shell} relative flex min-h-0 flex-1 flex-col motion-safe:lg:border-b motion-safe:lg:border-leaf/15 motion-safe:lg:pb-5`}>
          <div className="flex flex-wrap items-end gap-x-12 gap-y-3 motion-safe:lg:mb-8">
            <div>
              <p className="font-mono text-xs tracking-widest text-mist uppercase">Career so far</p>
              <h2 className="mt-2 text-3xl leading-none font-semibold tracking-tight text-white uppercase">Experience &amp; Awards</h2>
            </div>
            <p className="text-mist">Where I have worked and studied, and the awards I earned along the way.</p>
          </div>
          <motion.div ref={track} onScroll={onSwipe} style={{ x }} className="mt-8 flex min-h-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] will-change-transform motion-safe:lg:my-auto motion-safe:lg:max-h-[32rem] motion-safe:lg:snap-none motion-safe:lg:gap-8 motion-safe:lg:overflow-visible">
            {experience.map((item, i) => <ExperienceCard key={item.id} item={item} index={i} progress={scrollYProgress} pinLength={pinLength} pinned={pinned} reduced={reduced} />)}
          </motion.div>
          <div className="mt-2 flex justify-center motion-safe:lg:hidden">
            {experience.map((item, i) => (
              <button key={item.id} type="button" onClick={() => showCard(i)} aria-label={`Show card ${i + 1}: ${item.role}`} aria-current={i === current ? 'true' : undefined} className="group flex h-11 min-w-11 cursor-pointer items-center justify-center px-1">
                <span className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${i === current ? 'w-10 bg-leaf' : 'w-5 bg-leaf/35 group-hover:bg-leaf/70'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  )
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  // Ends on the row's bottom edge: the last row stops moving before its top reaches the upper part of a tall screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.85'] })
  const rise = useTransform(scrollYProgress, [0, 1], [0, 1], { ease: easeOut })
  const y = useTransform(rise, [0, 1], [56, 0])
  const scale = useTransform(rise, [0, 1], [0.97, 1])
  const title = project.title ?? `Project ${index + 1}`

  return (
    <motion.article ref={ref} style={reduced ? undefined : { opacity: rise, y, scale }} className="group grid items-start gap-7 will-change-transform lg:grid-cols-2 lg:gap-12">
      <div className={`min-w-0 ${index % 2 ? 'lg:order-last' : ''}`}>
        {project.views
          ? <ProjectGallery title={title} views={project.views} />
          : <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-leaf/15 transition-colors duration-500 group-hover:border-leaf/70">
              {project.image
                ? <img src={project.image} alt={`Screenshot of ${title}`} loading="lazy" className="h-full w-full object-cover transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-[1.035]" />
                : <Placeholder label="Screenshot coming soon" number={index + 1} />}
            </div>}
      </div>
      <div>
        {project.role && <p className="mb-2 font-mono text-xs tracking-widest text-leaf uppercase">{project.role}</p>}
        <h3 className="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-tight font-bold tracking-[-0.04em] text-white">{title}</h3>
        <p className="mt-3 max-w-xl leading-6 text-mist">{project.description ?? 'Project details coming soon.'}</p>
        {project.summary && (
          <>
            <h4 className="mt-5 font-mono text-xs tracking-widest text-mist uppercase">Highlights</h4>
            <ol className="mt-2 text-zinc-200">
              {project.summary.map((point, i) => (
                <li key={point} className="flex gap-4 leading-7"><span aria-hidden="true" className="font-mono text-xs leading-7 text-leaf">0{i + 1}</span>{point}</li>
              ))}
            </ol>
          </>
        )}
        {project.tech && (
          <ul aria-label="Technology" className="mt-4 flex flex-wrap gap-1.5">
            {project.tech.map((tech) => <li key={tech} className="rounded-full border border-leaf/25 px-3 py-1 text-xs font-semibold text-zinc-200">{tech}</li>)}
          </ul>
        )}
        <a href={`/projects/${project.id}`} className="mt-3 inline-flex items-center gap-3 py-3 text-white underline decoration-leaf underline-offset-8 transition-[color,text-underline-offset] duration-300 hover:text-leaf hover:underline-offset-[12px]">
          View project<span className="sr-only">: {title}</span><ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  )
}

const projectTypes = ['Project Website', 'Project System'] as const

export function Projects() {
  const shown = systems.slice(0, 5)
  const [type, setType] = useState<(typeof projectTypes)[number]>('Project Website')
  const reduced = useReducedMotion()
  const panel = useStickyPanel()

  return (
    <>
    {/* Link target. It stays put, unlike the sticky panel. Pulled up one screen on desktop, so the panel slides over the pinned Experience section. */}
    <div id="projects" className="-mt-8 motion-safe:lg:mt-[-100svh]" />
    <section ref={panel} className={`${stickyPanel} z-10 rounded-t-[2rem] border-t border-leaf/30 bg-[linear-gradient(#0f2a1a,#060907_40rem)] px-5 pt-20 pb-20 max-lg:pb-[45svh] motion-safe:max-lg:pt-[100svh] sm:px-8 lg:rounded-t-[2.5rem] lg:pt-36 lg:pb-28`}>
      {/* One screen high and sticky, so the symbols drift at the same pace as in the other sections, however tall this one gets. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="sticky top-0 h-svh"><FloatingCode /></div>
      </div>
      {/* On small screens the word fills the first screen, holds while the heading rises over it, then scrolls away before the long project list. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-12 motion-safe:max-lg:top-0 motion-safe:max-lg:h-[200svh] lg:top-16">
        <div className="overflow-hidden text-center text-[17vw] leading-none font-bold tracking-[-0.075em] text-leaf/10 uppercase select-none motion-safe:max-lg:sticky motion-safe:max-lg:top-0 motion-safe:max-lg:flex motion-safe:max-lg:h-svh motion-safe:max-lg:items-center motion-safe:max-lg:justify-center">Projects</div>
      </div>
      <div className={`${shell} relative`}>
        <div className="flex flex-col gap-7 border-b border-leaf/15 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs tracking-widest text-mist uppercase">Things I have made</p>
            <h2 className="mt-2 text-3xl leading-none font-semibold tracking-tight text-white uppercase">Selected projects</h2>
          </div>
          <div role="group" aria-label="Project type" className="relative grid grid-cols-2 rounded-full border border-leaf/25 bg-ink/70 p-1 sm:w-[26rem]">
            <span aria-hidden="true" className={`absolute inset-y-1 left-1 w-[calc(50%-.25rem)] rounded-full bg-leaf transition-[translate] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${type === 'Project System' ? 'translate-x-full' : ''}`} />
            {projectTypes.map((name) => (
              <button key={name} type="button" aria-pressed={type === name} onClick={() => setType(name)} className="relative min-h-11 rounded-full px-2 text-sm font-semibold whitespace-nowrap text-zinc-200 transition-colors duration-300 hover:text-leaf aria-pressed:text-ink sm:text-base">{name}</button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
        <motion.div key={type} initial={{ opacity: 0, y: reduced ? 0 : 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }} exit={{ opacity: 0, transition: { duration: 0.15 } }} className={type === 'Project System' ? 'mt-12 lg:mt-24' : 'mt-8 lg:mt-12'}>
          {type === 'Project Website' && <WebsitesGrid heading="h3" />}
          {type === 'Project System' && shown.map((project, i) => (
            <Fragment key={project.id}>
              {i > 0 && (
                <div aria-hidden="true" className="flex items-center gap-4 py-14 max-lg:pt-[30svh] font-mono text-xs tracking-widest text-mist uppercase before:h-px before:flex-1 before:bg-leaf/15 after:h-px after:flex-1 after:bg-leaf/15 lg:py-28">
                  Next project / {i + 1} of {shown.length}
                </div>
              )}
              <ProjectRow project={project} index={i} />
            </Fragment>
          ))}
        </motion.div>
        </AnimatePresence>
        <a href="/projects" className="mx-auto mt-16 block w-fit btn-fill rounded-full bg-leaf px-8 py-3.5 text-ink lg:mt-24">
          <span className="font-mono text-sm font-semibold tracking-wider uppercase">View all projects</span>
        </a>
      </div>
    </section>
    </>
  )
}

const mailIcon = 'absolute inset-0 m-auto h-5 w-5 transition-[translate] duration-500 ease-[cubic-bezier(.22,1,.36,1)] sm:h-6 sm:w-6'

// lvh plus the corner radius: at the end of the page the panel covers the whole screen, also when a phone hides its address bar.
export function Contact() {
  return (
    <section id="contact" className="relative z-20 flex min-h-[calc(100lvh+2.5rem)] flex-col items-center justify-between gap-16 overflow-hidden rounded-t-[2rem] border-t border-leaf/30 bg-moss px-5 pt-20 pb-10 text-center sm:px-8 lg:rounded-t-[2.5rem]">
      <FloatingCode />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[12%] text-[21vw] leading-none font-bold tracking-[-0.075em] text-leaf/10 uppercase select-none">Contact</div>
      <div className="relative space-y-3 font-mono text-xs tracking-widest text-mist uppercase">
        <p>Get in touch</p>
        <p>Indonesia / <LocalTime /></p>
      </div>
      <Reveal className="relative">
        <h2 className="text-[clamp(3.25rem,2rem+8vw,9rem)] leading-[.98] font-bold tracking-[-0.045em] text-white uppercase">Let’s build<br />together</h2>
        {/* Opens a new Gmail message. The address stays visible for visitors who use another mail app. */}
        <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`} target="_blank" rel="noreferrer" className="group btn-fill mt-10 inline-flex max-w-full items-center gap-4 rounded-full bg-leaf py-2.5 pr-2.5 pl-6 text-left text-ink sm:gap-8 sm:py-3 sm:pr-3 sm:pl-9">
          <span className="min-w-0">
            <span className="block text-lg leading-tight font-semibold tracking-tight sm:text-2xl">Send me a message</span>
            <span className="mt-0.5 block font-mono text-xs [overflow-wrap:anywhere] sm:text-sm">{profile.email}</span>
          </span>
          {/* On hover the envelope flies off and a paper plane takes its place. */}
          <span aria-hidden="true" className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-ink text-leaf sm:h-16 sm:w-16">
            <Mail className={`${mailIcon} motion-safe:group-hover:translate-x-12 motion-safe:group-hover:-translate-y-12`} />
            <Send className={`${mailIcon} -translate-x-12 translate-y-12 motion-safe:group-hover:translate-0`} />
          </span>
        </a>
        <ul className="mt-6 flex flex-wrap justify-center gap-x-8 font-mono text-sm tracking-wider text-mist uppercase">
          <li><a href="/resume" className="link-line block py-3 hover:text-leaf">Resume</a></li>
          {profile.socials.map(({ label, href }) => (
            <li key={label}>
              {href
                ? <a href={href} target="_blank" rel="noreferrer" className="link-line block py-3 hover:text-leaf">{label}</a>
                : <span title="Link coming soon" className="block py-3 transition-colors hover:text-zinc-100">{label}<span className="sr-only">: link coming soon</span></span>}
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="relative font-mono text-xs tracking-widest text-mist uppercase">© 2026 Tony Pradipta / Balinese</p>
    </section>
  )
}
