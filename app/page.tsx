import { About, Contact, Experience, Projects } from '@/components/Sections'
import { Hero } from '@/components/Hero'

// overflow-x-clip, not overflow-hidden: hidden would break the sticky Experience section.
export default function Page() {
  return <main className="home overflow-x-clip bg-ink"><Hero /><About /><Experience /><Projects /><Contact /></main>
}
