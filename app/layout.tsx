import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif, Manrope } from 'next/font/google'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { PageTransition } from '@/components/PageTransition'

// Manrope: headings and body. Geist: large statements. Geist Mono: small labels and numbers. Instrument Serif: the name.
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' })
const geist = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

const instrumentSerif = Instrument_Serif({ subsets: ['latin'], variable: '--font-instrument', display: 'swap', weight: '400', style: ['normal', 'italic'] })

export const metadata: Metadata = {
  title: 'Tony Pradipta | Full-Stack Web Developer',
  description: 'Portfolio of Tony Pradipta, a full-stack web developer in Bali.',
  generator: 'v0.app',
  icons: { icon: '/logo.svg', apple: '/logo-180.png' },
  // The preview shown when a link is shared. Vercel fills in the domain; on another host, add metadataBase: new URL('https://...').
  openGraph: { type: 'website', siteName: 'Tony Pradipta', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Tony Pradipta, full-stack web developer' }] },
  twitter: { card: 'summary_large_image' },
}
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#09090B' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`bg-[#09090B] ${manrope.variable} ${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}><body className="antialiased"><ReactLenis root options={{ lerp: 0.14 }} /><Navbar />{children}<PageTransition />{process.env.NODE_ENV === 'production' && <Analytics />}</body></html> }
