'use client'
import { useState } from 'react'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <nav className={open ? 'site-nav open' : 'site-nav'}>
      <div className="wrap nav-inner">
        <div className="logo">sarath<span>.</span>s</div>

        <button
          className="nav-toggle"
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul onClick={() => setOpen(false)}>
          <li><a href="#services">Services</a></li>
          <li><a href="#work">Work</a></li>
          <li><a href="#process">Process</a></li>
          <li><a className="nav-cta" href="#contact">Get a quote</a></li>
        </ul>
      </div>
    </nav>
  )
}
