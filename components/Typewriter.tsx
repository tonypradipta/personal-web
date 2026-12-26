'use client'

import { useEffect, useState } from 'react'

interface TypewriterProps {
  phrases: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
  className?: string
  cursorColor?: string
}

export function Typewriter({
  phrases,
  typingSpeed = 90,
  deletingSpeed = 40,
  pauseDuration = 3000,
  className = '',
  cursorColor = 'bg-emerald-400',
}: TypewriterProps) {
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [reverse, setReverse] = useState(false)
  const [blink, setBlink] = useState(true)

  // Cursor blink effect
  useEffect(() => {
    const timeout = setInterval(() => {
      setBlink((prev) => !prev)
    }, 500)
    return () => clearInterval(timeout)
  }, [])

  // Typewriter effect logic
  useEffect(() => {
    if (phrases.length === 0) return

    const currentPhrase = phrases[index]

    if (subIndex === currentPhrase.length + 1 && !reverse) {
      const timeout = setTimeout(() => {
        setReverse(true)
      }, pauseDuration)
      return () => clearTimeout(timeout)
    }

    if (subIndex === 0 && reverse) {
      setReverse(false)
      setIndex((prev) => (prev + 1) % phrases.length)
      return
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1))
    }, reverse ? deletingSpeed : typingSpeed)

    return () => clearTimeout(timeout)
  }, [subIndex, index, reverse, phrases, typingSpeed, deletingSpeed, pauseDuration])

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{phrases[index].substring(0, subIndex)}</span>
      <span
        className={`ml-1 inline-block h-[0.85em] w-[2px] ${cursorColor} transition-opacity duration-100 ${
          blink ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  )
}
