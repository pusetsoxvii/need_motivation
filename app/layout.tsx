import { Inter } from 'next/font/google'
import { Metadata } from 'next'
import React, { ReactNode } from 'react'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Motivational Quotes Generator',
  description: 'Generate inspiring motivational quotes to brighten your day',
  keywords: 'motivational quotes, inspiration, positive thinking, daily quotes',
  authors: [{ name: 'Motivational Quotes App' }],
  viewport: 'width=device-width, initial-scale=1',
}

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps): React.JSX.Element {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
