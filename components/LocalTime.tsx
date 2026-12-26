'use client'

import { useEffect, useState } from 'react'

const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Makassar', timeStyle: 'medium' })

export function LocalTime() {
  // Empty until mounted, so the server and browser render the same text.
  const [time, setTime] = useState('--:--:--')

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()))
    tick()
    const timer = setInterval(tick, 1000)
    return () => clearInterval(timer)
  }, [])

  return <span className="tabular-nums">{time} WITA</span>
}
