import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '11+ Exam Question Generator - GL, CEM & ISEB Practice',
  description: 'Free practice questions for 11+ exams. Choose your exam board (GL Assessment, CEM, or ISEB) and practice with authentic exam-style questions.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
