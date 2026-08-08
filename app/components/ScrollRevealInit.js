'use client'
import { useEffect } from 'react'

export default function ScrollRevealInit() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'))
    if (!els.length) return

    const markIn = el => el.classList.add('in')

    if (!('IntersectionObserver' in window)) {
      els.forEach(markIn)
      return
    }

    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { markIn(e.target); io.unobserve(e.target) }
      }),
      { threshold: 0, rootMargin: '0px 0px -30px 0px' }
    )

    // rAF ensures layout is fully painted before we start observing
    const raf = requestAnimationFrame(() => els.forEach(el => io.observe(el)))

    // Hard fallback: reveal everything after 1.5 s regardless
    const fallback = setTimeout(() => els.forEach(markIn), 1500)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(fallback)
      io.disconnect()
    }
  }, [])

  return null
}
