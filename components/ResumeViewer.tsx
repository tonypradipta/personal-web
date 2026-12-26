'use client'

import { useState } from 'react'

// Shows one CV at a time. The sheets are pictures of the PDF pages, made from data/resume-en.html and data/resume.html.
export function ResumeViewer({ english, indonesian }: { english: string; indonesian?: string }) {
  const [inIndonesian, setInIndonesian] = useState(false)
  const file = inIndonesian && indonesian ? indonesian : english
  const sheet = inIndonesian ? '/resume-id-' : '/resume-'
  const language = inIndonesian ? 'Indonesian' : 'English'

  return (
    <>
      <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a href={file} download className="btn-fill inline-flex h-11 items-center rounded-full bg-leaf px-5 text-ink"><span className="font-mono text-xs font-semibold tracking-widest uppercase">Download PDF</span></a>
        {indonesian && <button type="button" onClick={() => setInIndonesian(!inIndonesian)} className="link-line cursor-pointer py-3 text-zinc-200 hover:text-leaf">{inIndonesian ? 'English version' : 'Indonesian version'}</button>}
      </div>
      <div className="mt-6 grid gap-6">
        {[1, 2].map((page) => (
          <img key={sheet + page} src={`${sheet}${page}.webp`} alt={`Resume of Tony Pradipta in ${language}, page ${page} of 2. The PDF has the same content as text.`} width={1588} height={2246} loading={page > 1 ? 'lazy' : undefined} fetchPriority={page === 1 ? 'high' : undefined} className="h-auto w-full rounded-sm bg-white" />
        ))}
      </div>
    </>
  )
}
