'use client'

import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ProjectView } from '@/types'

const arrow = 'absolute top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-cream/25 bg-ink/80 text-cream transition-colors duration-300 hover:bg-leaf hover:text-ink aria-disabled:cursor-not-allowed aria-disabled:opacity-40 aria-disabled:hover:bg-ink/80 aria-disabled:hover:text-cream'

export function ProjectGallery({ title, views, priority = false }: { title: string; views: ProjectView[]; priority?: boolean }) {
  const track = useRef<HTMLUListElement>(null)
  // The slide a click is heading to, so quick clicks add up while the track is still moving.
  const target = useRef<number | null>(null)
  const [index, setIndex] = useState(0)
  const last = views.length - 1

  const move = (step: number) => {
    const next = Math.min(last, Math.max(0, (target.current ?? index) + step))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (next === index && target.current === null) return
    target.current = next
    track.current?.scrollTo({ left: next * track.current.clientWidth, behavior: reduced ? 'instant' : 'smooth' })
  }

  const onScroll = () => {
    if (!track.current) return
    const current = Math.round(track.current.scrollLeft / track.current.clientWidth)
    if (current === target.current) target.current = null
    setIndex(current)
  }

  return (
    <section aria-label={`Screenshots of ${title}`}>
      <div className="relative">
        <ul ref={track} onScroll={onScroll} onPointerDown={() => { target.current = null }} className="flex aspect-[16/10] snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl border border-leaf/15 [scrollbar-width:none]">
          {views.map((view, i) => (
            <li key={view.image} className="h-full w-full shrink-0 snap-start">
              <img src={view.image} alt={`${title}: ${view.caption}`} loading={i || !priority ? 'lazy' : undefined} fetchPriority={!i && priority ? 'high' : undefined} className="h-full w-full object-cover" />
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => move(-1)} aria-label="Previous screenshot" aria-disabled={index === 0} className={`${arrow} left-3 sm:left-5`}><ChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" onClick={() => move(1)} aria-label="Next screenshot" aria-disabled={index === last} className={`${arrow} right-3 sm:right-5`}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>
      <div className="mt-3 flex items-center justify-between gap-6">
        <p aria-live="polite" className="font-mono text-xs leading-5 tracking-widest text-mist uppercase">{index + 1} / {views.length} <span className="ml-2 text-zinc-200">{views[index].caption}</span></p>
        <div aria-hidden="true" className="hidden shrink-0 gap-1.5 sm:flex">
          {views.map((view, i) => <span key={view.image} className={`h-1.5 rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${i === index ? 'w-6 bg-leaf' : 'w-2.5 bg-leaf/25'}`} />)}
        </div>
      </div>
    </section>
  )
}
