import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'BSR - Complete School Management Software',
  description: 'Streamline your educational institution with BSR - the comprehensive school management software designed for modern schools in Ghana and beyond.',
  keywords: 'school management software, Ghana education, student management, fees management, school administration',
  authors: [{ name: 'BSR Team' }],
  openGraph: {
    title: 'BSR - Complete School Management Software',
    description: 'Streamline your educational institution with BSR - the comprehensive school management software designed for modern schools in Ghana and beyond.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  )
}