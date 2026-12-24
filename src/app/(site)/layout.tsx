import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './styles.css'

export const metadata: Metadata = {
  icons: { icon: '/loai-alashkar.svg' },
  title: 'Loai Alashkar | Senior Building Architect in Abu Dhabi',
  description: 'An architectural portfolio exploring materials, climate and place in Abu Dhabi.',
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth"><body>{children}</body></html>
}
