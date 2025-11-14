import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Upepo Ventures - Innovation Fund + Startup Builder + Accelerator',
  description: 'Supporting African and global tech innovators. We incubate ideas, launch startups, and invest in groundbreaking technologies.',
  keywords: 'startup accelerator, innovation fund, African tech, startup incubator, venture capital, tech ecosystem',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
