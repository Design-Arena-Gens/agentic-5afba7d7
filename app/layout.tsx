import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'StyleHub - Modern Clothing Store',
  description: 'Shop the latest fashion trends and timeless classics',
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
