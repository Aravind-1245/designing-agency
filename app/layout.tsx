import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Pixelforge Studio — Creative Design Agency',
  description:
    'We craft bold digital experiences — UI/UX design, web development, branding & digital marketing.',
  keywords: ['design agency', 'UI UX', 'web development', 'branding', 'Next.js'],
  openGraph: {
    title: 'Pixelforge Studio',
    description: 'We craft bold digital experiences.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
