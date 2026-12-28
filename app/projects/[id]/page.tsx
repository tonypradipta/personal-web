import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { ProjectGallery } from '@/components/ProjectGallery'
import { Placeholder } from '@/components/Sections'
import { projects } from '@/data/portfolio'

type Props = { params: Promise<{ id: string }> }

const label = 'font-mono text-xs tracking-widest text-mist uppercase'
const twoDigits = (value: number) => String(value).padStart(2, '0')
const titleOf = (index: number) => projects[index].title ?? `Project ${index + 1}`

export const generateStaticParams = () => projects.map(({ id }) => ({ id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const index = projects.findIndex((project) => project.id === id)
  if (index < 0) return {}
  return { title: `${titleOf(index)} | Tony Pradipta`, description: projects[index].description }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const index = projects.findIndex((project) => project.id === id)
  if (index < 0) notFound()

  const project = projects[index]
  const title = titleOf(index)
  const previous = (index - 1 + projects.length) % projects.length
  const next = (index + 1) % projects.length
  const facts = [['Role', project.role], ['Type', project.category]].filter(([, value]) => value)

  return (
    <main className="home min-h-svh overflow-x-clip bg-[linear-gradient(#0f2a1a,#060907_50rem)] pt-24 lg:pt-28">
      <article className="mx-auto max-w-[1240px] px-5 sm:px-8 xl:px-0">
        <header className="pb-12 lg:pb-16">
          <a href="/projects" className="group inline-flex items-center gap-3 py-3.5 text-mist transition-colors hover:text-leaf">
            <ArrowLeft size={16} aria-hidden="true" className="transition-[translate] duration-300 motion-safe:group-hover:-translate-x-1" />
            <span className="font-mono text-xs tracking-widest uppercase">All projects</span>
          </a>
          <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-end lg:gap-12">
            <div>
              <p className={label}>Project {twoDigits(index + 1)}{project.category && ` / ${project.category}`}</p>
              <h1 className="mt-5 text-[clamp(2.8rem,5.4vw,5.6rem)] leading-[.98] font-semibold tracking-[-0.055em] text-balance text-white">{title}</h1>
              <p className="mt-6 max-w-3xl leading-7 text-mist sm:text-lg sm:leading-8">{project.description ?? 'Project details coming soon.'}</p>
              {project.url && (
                <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-fill mt-8 inline-flex items-center gap-2 rounded-full bg-leaf px-7 py-3.5 text-ink">
                  <span className="font-mono text-sm font-semibold tracking-wider uppercase">Live demo<span className="sr-only"> (opens in a new tab)</span></span><ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
            {facts.length > 0 && (
              <dl className="space-y-6 border-l border-leaf/25 pl-5">
                {facts.map(([name, value]) => (
                  <div key={name}><dt className={label}>{name}</dt><dd className="mt-2 font-semibold text-white">{value}</dd></div>
                ))}
              </dl>
            )}
          </div>
        </header>

        {project.views ? <ProjectGallery title={title} views={project.views} priority /> : <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-leaf/15">
          {project.image
            ? <img src={project.image} alt={`Screenshot of ${title}`} fetchPriority="high" className="h-full w-full object-cover" />
            : <Placeholder label="Screenshot coming soon" number={index + 1} />}
        </div>}

        {project.highlights && (
          <section className="grid gap-8 pt-20 lg:grid-cols-[minmax(0,.7fr)_minmax(0,1fr)] lg:gap-12 lg:pt-28">
            <div>
              <p className={label}>Project story</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-white sm:text-5xl">What I built</h2>
            </div>
            <ol className="border-b border-leaf/15">
              {project.highlights.map((highlight, i) => (
                <li key={i} className="grid grid-cols-[2.75rem_1fr] gap-3 border-t border-leaf/15 py-5 leading-7 text-zinc-200">
                  <span aria-hidden="true" className="font-mono text-sm leading-7 text-leaf">{twoDigits(i + 1)}</span>{highlight}
                </li>
              ))}
            </ol>
          </section>
        )}

        {project.tech && (
          <section className="mt-16 flex flex-col gap-5 border-t border-leaf/15 pt-7 sm:flex-row sm:items-start sm:justify-between lg:mt-20">
            <h2 className={label}>Technology</h2>
            <ul className="flex flex-wrap gap-2 sm:justify-end">
              {project.tech.map((tech) => <li key={tech} className="rounded-full border border-leaf/25 px-4 py-2 text-sm font-semibold text-zinc-200">{tech}</li>)}
            </ul>
          </section>
        )}
      </article>

      <nav aria-label="More projects" className="mt-20 grid border-t border-leaf/15 md:grid-cols-2 lg:mt-28">
        <a href={`/projects/${projects[previous].id}`} className="group flex min-h-52 flex-col justify-between border-b border-leaf/15 px-5 py-9 text-white transition-colors duration-300 hover:bg-cream hover:text-ink sm:px-8 md:border-r md:border-b-0 lg:px-14">
          <span className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase"><ArrowLeft size={16} aria-hidden="true" className="transition-[translate] duration-300 motion-safe:group-hover:-translate-x-1" />Previous project</span>
          <span className="mt-8 text-2xl leading-tight font-semibold tracking-[-0.035em] sm:text-3xl">{titleOf(previous)}</span>
        </a>
        <a href={`/projects/${projects[next].id}`} className="group flex min-h-52 flex-col items-end justify-between px-5 py-9 text-right text-white max-md:bg-leaf max-md:text-ink transition-colors duration-300 hover:bg-cream hover:text-ink sm:px-8 lg:px-14">
          <span className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase">Next project<ArrowRight size={16} aria-hidden="true" className="transition-[translate] duration-300 motion-safe:group-hover:translate-x-1" /></span>
          <span className="mt-8 text-2xl leading-tight font-semibold tracking-[-0.035em] sm:text-3xl">{titleOf(next)}</span>
        </a>
      </nav>
    </main>
  )
}
