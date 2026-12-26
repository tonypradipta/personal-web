import type { Metadata } from 'next'
import { ProjectsGrid } from '@/components/ProjectsGrid'
import { projects } from '@/data/portfolio'

export const metadata: Metadata = { title: 'All projects | Tony Pradipta' }

export default function ProjectsPage() {
  return (
    <main className="home min-h-svh overflow-x-clip bg-[linear-gradient(#0f2a1a,#060907_50rem)] px-5 pt-32 pb-20 sm:px-8 lg:pt-44 lg:pb-28">
      <div className="mx-auto max-w-[1240px]">
        <header className="relative pb-16 lg:pb-28">
          <p aria-hidden="true" className="pointer-events-none absolute -top-6 right-0 text-[clamp(6rem,22vw,18rem)] leading-none font-bold tracking-[-0.08em] text-leaf/10 uppercase select-none lg:-top-12">Work</p>
          <div className="relative">
            <p className="font-mono text-xs tracking-widest text-mist uppercase">Project index / {String(projects.length).padStart(2, '0')}</p>
            <h1 className="mt-6 text-[clamp(3.5rem,10vw,8.5rem)] leading-[.95] font-semibold tracking-[-0.07em] [word-spacing:.08em] text-white">All projects.</h1>
            <p className="mt-6 max-w-2xl leading-7 text-mist sm:text-lg sm:leading-8">Websites and interfaces I have designed and built, all in one place.</p>
          </div>
        </header>

        <ProjectsGrid />

        <section className="mt-12 flex flex-col gap-9 rounded-[2rem] bg-cream px-7 py-12 text-ink sm:px-12 sm:py-16 lg:mt-20 lg:flex-row lg:items-end lg:justify-between lg:px-16">
          <div>
            <p className="font-mono text-xs tracking-widest text-[#3d3a30] uppercase">Got an idea?</p>
            <h2 className="mt-4 max-w-2xl text-4xl leading-none font-semibold tracking-[-0.05em] text-balance sm:text-6xl">Tell me what you want to build.</h2>
          </div>
          <a href="/#contact" className="w-fit shrink-0 border-b border-ink py-3 transition-[color,border-color,padding] duration-300 hover:border-[#1b7a41] hover:text-[#1b7a41] motion-safe:hover:pr-6">
            <span className="font-mono text-sm font-semibold tracking-widest uppercase">Send me a message</span>
          </a>
        </section>
      </div>
    </main>
  )
}
