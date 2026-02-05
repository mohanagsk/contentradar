import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ContentRadar — PRD',
  description: 'DIY Viral Content Intelligence · Free Alternative to Sandcastles.ai',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0a] text-gray-200 antialiased">
        {children}
      </body>
    </html>
  )
}
