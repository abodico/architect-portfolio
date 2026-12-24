'use client'

import { useEffect } from 'react'

export function ThemeToggle() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-color-scheme: light)')
    const followDevice = () => {
      if (!document.documentElement.dataset.theme) {
        document.documentElement.dataset.system = preference.matches ? 'light' : 'dark'
      }
    }
    followDevice()
    preference.addEventListener('change', followDevice)
    return () => preference.removeEventListener('change', followDevice)
  }, [])

  function toggle() {
    const root = document.documentElement
    const next = (root.dataset.theme ?? root.dataset.system) === 'light' ? 'dark' : 'light'
    root.dataset.theme = next
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      // The current page still works when storage is disabled.
    }
  }

  return (
    <button className="theme-toggle" type="button" onClick={toggle}>
      <span className="to-light">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
        </svg>
        <span className="sr-only">Switch to light mode</span>
      </span>
      <span className="to-dark">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
        </svg>
        <span className="sr-only">Switch to dark mode</span>
      </span>
    </button>
  )
}
