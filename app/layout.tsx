import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ideas in Motion | Portfolio',
  description: 'A creative portfolio showcasing projects, animations, and the journey from idea to reality',
  keywords: ['portfolio', 'web developer', 'data science', 'animations', 'next.js'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Ideas in Motion | Portfolio',
    description: 'Experience creativity and innovation in motion',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
