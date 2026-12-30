'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { websites } from '@/data/portfolio'
import type { Project } from '@/types'
import { Reveal } from './motion'

function BrowserBar({ address }: { address: string }) {
  return (
    <div className="flex h-10 items-center gap-3 border-b border-leaf/15 bg-moss px-4">
      <span aria-hidden="true" className="flex gap-1.5">
        {[0, 1, 2].map((dot) => <span key={dot} className="h-2.5 w-2.5 rounded-full bg-leaf/30 transition-colors duration-300 group-hover:bg-leaf" />)}
      </span>
      <span className="min-w-0 truncate rounded-full bg-ink/70 px-4 py-1 font-mono text-xs text-mist">{address}</span>
    </div>
  )
}

// The whole card opens the live demo. The details link sits above that layer.
export function WebsiteCard({ website, heading: Heading = 'h2' }: { website: Project; heading?: 'h2' | 'h3' }) {
  const title = website.title ?? 'Untitled website'
  const screenshot = website.fullPage ?? website.image
  const view = useRef<HTMLDivElement>(null)
  const inView = useInView(view, { amount: 0.4 })
  return (
    <article className="group relative flex h-full flex-col gap-6 rounded-3xl border border-leaf/15 bg-moss/70 p-3 transition-colors duration-500 hover:border-leaf/60 sm:p-4">
      <div className="overflow-hidden rounded-xl border border-leaf/15 bg-ink">
        <BrowserBar address={website.url ? new URL(website.url).host : title} />
        {/* cqh is the height of this window, so the screenshot stops exactly at the bottom of the page. */}
        <div ref={view} className="aspect-[16/10] overflow-hidden [container-type:size]">
          {screenshot && <img src={screenshot} alt={`Screenshot of ${title}`} loading="lazy" className={`w-full ${website.fullPage ? `${inView ? 'auto-scroll' : ''} h-auto transition-[translate] duration-1000 ease-in-out motion-safe:group-hover:[translate:0_calc(-100%_+_100cqh)] motion-safe:group-hover:duration-[14s]` : 'h-full object-cover'}`} />}
        </div>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-3 sm:px-3 lg:py-3">
        {website.category && <p className="font-mono text-xs tracking-widest text-leaf uppercase">{website.category}</p>}
        <Heading className="mt-2 text-2xl leading-tight font-bold tracking-[-0.04em] text-white sm:text-3xl">{title}</Heading>
        {/* Only the first sentence: the cards are narrow, and the details page has the full text. */}
        <p className="mt-3 leading-7 text-mist">{website.description?.split(/(?<=\.)\s/)[0]}</p>
        {website.tech && (
          <ul aria-label="Technology" className="mt-4 flex flex-wrap gap-1.5">
            {website.tech.map((tech) => <li key={tech} className="rounded-full border border-leaf/25 px-3 py-1 text-xs font-semibold text-zinc-200">{tech}</li>)}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-7">
          {website.url && (
            <a href={website.url} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-3xl">
              <span className="btn-fill z-10 inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3 font-mono text-sm font-semibold tracking-wider text-ink uppercase">
                Live demo<ArrowUpRight size={18} aria-hidden="true" />
              </span>
              <span className="sr-only">of {title}, opens in a new tab</span>
            </a>
          )}
          <a href={`/projects/${website.id}`} className="relative z-10 py-3 text-white underline decoration-leaf underline-offset-8 transition-colors duration-300 hover:text-leaf">
            View details<span className="sr-only">: {title}</span>
          </a>
        </div>
      </div>
    </article>
  )
}

export function WebsitesGrid({ heading }: { heading?: 'h2' | 'h3' }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {websites.map((website, i) => (
        <Reveal key={website.id} delay={(i % 3) * 0.12}>
          <WebsiteCard website={website} heading={heading} />
        </Reveal>
      ))}
    </div>
  )
}
