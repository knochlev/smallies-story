import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Smallies — A story of what we can build together',
  description: 'An optimistic story about people, connection, community and shared impact.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  )
}
