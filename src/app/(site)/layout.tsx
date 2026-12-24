import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './styles.css'

export const metadata: Metadata = {
  icons: { icon: '/loai-alashkar.svg' },
  title: 'Loai Alashkar | Senior Building Architect in Abu Dhabi',
  description: 'An architectural portfolio exploring materials, climate and place in Abu Dhabi.',
}

// Apply the saved preference before the browser paints the portfolio.
const initializeTheme = `
  (() => {
    const root = document.documentElement
    root.dataset.system = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    try {
      const theme = localStorage.getItem('portfolio-theme')
      if (theme === 'light' || theme === 'dark') root.dataset.theme = theme
    } catch {}
  })()
`

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: initializeTheme }} /></head>
      <body>{children}</body>
    </html>
  )
}
