import type { Metadata } from 'next'
import { ResumeViewer } from '@/components/ResumeViewer'
import { profile } from '@/data/portfolio'

export const metadata: Metadata = { title: 'Resume | Tony Pradipta' }

export default function ResumePage() {
  return (
    <main className="home min-h-svh bg-ink px-5 pt-24 pb-16 sm:px-8 lg:pt-28">
      <div className="mx-auto max-w-[700px]">
        <h1 className="font-serif text-5xl leading-none text-white">Resume</h1>
        {profile.cv ? (
          <ResumeViewer english={profile.cv} indonesian={profile.cvIndonesian} />
        ) : (
          <p className="mt-8 text-lg text-mist">My resume will be available here soon.</p>
        )}
      </div>
    </main>
  )
}
