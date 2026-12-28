'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects, systems, websites } from '@/data/portfolio'
import type { Project } from '@/types'
import { Reveal } from './motion'
import { Placeholder } from './Sections'
import { WebsiteCard, WebsitesGrid } from './Websites'

const lists = { 'All projects': projects, 'Project Website': websites, 'Project System': systems }
type Filter = keyof typeof lists
const filters = Object.keys(lists) as Filter[]
const twoDigits = (value: number) => String(value).padStart(2, '0')

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const title = project.title ?? `Project ${index + 1}`
  return (
    <article className="group relative">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-leaf/15 transition-colors duration-500 group-hover:border-leaf/70">
        {project.image
          ? <img src={project.image} alt={`Screenshot of ${title}`} loading="lazy" className="h-full w-full object-cover transition-[scale] duration-700 ease-out motion-safe:group-hover:scale-[1.035]" />
          : <Placeholder label="Screenshot coming soon" number={index + 1} />}
        {project.category && <span className="absolute top-5 right-5 rounded-full bg-ink/85 px-3 py-2 font-mono text-xs leading-none text-white uppercase">{project.category}</span>}
        <span aria-hidden="true" className="absolute right-5 bottom-5 flex h-11 w-11 items-center justify-center rounded-full bg-cream text-ink transition-[translate,background-color] duration-300 group-hover:bg-leaf max-lg:bg-leaf motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1">
          <ArrowUpRight size={20} />
        </span>
      </div>
      <div className="mt-5 border-t border-leaf/15 pt-5">
        <p className="font-mono text-xs tracking-widest text-mist uppercase">{twoDigits(index + 1)}{project.role && ` / ${project.role}`}</p>
        <h2 className="mt-3 text-2xl leading-tight font-semibold tracking-[-0.035em] text-white sm:text-3xl">
          {/* The after: layer covers the whole card, so all of it is clickable. */}
          <a href={`/projects/${project.id}`} className="transition-colors group-hover:text-leaf decoration-leaf decoration-1 underline-offset-4 after:absolute after:inset-0 hover:underline">{title}</a>
        </h2>
        <p className="mt-3 max-w-[58ch] leading-7 text-mist">{project.description ?? 'Project details coming soon.'}</p>
      </div>
    </article>
  )
}

export function ProjectsGrid() {
  const [filter, setFilter] = useState<Filter>('All projects')
  const shown = lists[filter]

  return (
    <section aria-label="Project list">
      <div className="flex flex-col gap-6 border-y border-leaf/15 py-7 font-mono text-xs tracking-widest text-mist uppercase lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p id="filter-label">Filter by type</p>
          <div role="group" aria-labelledby="filter-label" className="mt-4 flex flex-wrap gap-2">
            {filters.map((name) => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)} className="min-h-11 rounded-full border border-leaf/25 px-5 text-zinc-200 uppercase transition-colors hover:border-leaf hover:text-leaf aria-pressed:border-cream aria-pressed:bg-cream aria-pressed:text-ink">
                {name}<span className="ml-2">{twoDigits(lists[name].length)}</span>
              </button>
            ))}
          </div>
        </div>
        <p aria-live="polite">Showing {twoDigits(shown.length)} {shown.length === 1 ? 'project' : 'projects'}</p>
      </div>

      {filter === 'Project Website' ? <div className="py-12 lg:py-16"><WebsitesGrid /></div> : <div className="grid gap-x-10 gap-y-14 py-12 md:grid-cols-2 lg:gap-y-20 lg:py-16">
        {shown.map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 0.12} className="relative">
            {websites.includes(project) ? <WebsiteCard website={project} /> : <ProjectCard project={project} index={projects.indexOf(project)} />}
          </Reveal>
        ))}
      </div>}
    </section>
  )
}
