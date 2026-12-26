'use client'

import { useEffect, useRef } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useLenis } from 'lenis/react'
import { projects } from '@/data/portfolio'

const labelOf = ({ pathname, hash }: URL) =>
  projects.find(({ id }) => pathname === `/projects/${id}`)?.title ?? (hash.slice(1) || pathname.split('/')[1] || 'home')

async function play(el: HTMLElement, state: 'cover' | 'reveal') {
  el.dataset.state = state
  await Promise.allSettled(el.getAnimations({ subtree: true }).map((animation) => animation.finished))
}

function reset(el: HTMLElement) {
  el.hidePopover()
  delete el.dataset.state
}

// Two halves close along a slash, show the next page as a code tag, then slide apart along that slash. The styles are in globals.css.
// It also glides between sections of the same page.
export function PageTransition() {
  const overlay = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLSpanElement>(null)
  const timeout = useRef<ReturnType<typeof setTimeout>>(undefined)
  const router = useRouter()
  const pathname = usePathname()
  const lenis = useLenis()

  useEffect(() => {
    const onClick = async (e: MouseEvent) => {
      const el = overlay.current
      const link = (e.target as Element).closest?.<HTMLAnchorElement>('a[href]')
      if (!el || !link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || link.target === '_blank' || link.hasAttribute('download')) return
      const url = new URL(link.href)
      if (url.origin !== location.origin) return
      if (url.pathname === location.pathname) {
        const section = document.getElementById(url.hash.slice(1))
        if (!section || !lenis) return
        e.preventDefault()
        history.pushState(null, '', url.hash)
        // Longer distances get more time, so the page glides instead of rushing past.
        const distance = Math.abs(section.getBoundingClientRect().top)
        lenis.start()
        lenis.scrollTo(section, {
          duration: Math.min(1.4 + distance / 2500, 4.5),
          easing: (t) => (1 - Math.cos(Math.PI * t)) / 2,
          // Keyboard users continue from the section they went to.
          onComplete: () => {
            section.tabIndex = -1
            section.focus({ preventScroll: true })
          },
        })
        return
      }
      // Browsers without popover support and visitors who prefer less motion get a normal page load.
      if (!el.showPopover || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      e.preventDefault()
      if (el.dataset.state) return

      const href = url.pathname + url.search + url.hash
      label.current!.textContent = labelOf(url)
      router.prefetch(href)
      // A popover sits in the top layer, so it also covers the open menu.
      el.showPopover()
      await play(el, 'cover')
      router.push(href)
      // If the new page never arrives, load it the normal way.
      timeout.current = setTimeout(() => {
        reset(el)
        location.assign(href)
      }, 10000)
    }

    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [router, lenis])

  // The new page is in place: set its scroll position behind the cover, then open.
  useEffect(() => {
    const el = overlay.current
    if (el?.dataset.state !== 'cover') return
    clearTimeout(timeout.current)
    requestAnimationFrame(async () => {
      const target = document.getElementById(location.hash.slice(1)) ?? 0
      lenis?.resize()
      lenis?.scrollTo(target, { immediate: true, force: true })
      await play(el, 'reveal')
      reset(el)
    })
    // Only a page change may open the cover.
  }, [pathname])

  return (
    <div ref={overlay} popover="manual" aria-hidden="true" className="page-cover">
      <div className="page-half page-half-left" />
      <div className="page-half page-half-right" />
      <svg className="page-slash" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M60 0 40 100" vectorEffect="non-scaling-stroke" /></svg>
      <p className="page-tag">
        <span className="page-tag-open">&lt;</span>
        <span className="overflow-hidden"><span ref={label} className="page-tag-name" /></span>
        <span className="page-tag-close">/&gt;</span>
      </p>
    </div>
  )
}
