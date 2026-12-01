import type { Metadata } from 'next'
import './globals.css'
import { getSiteUrl } from './site-url'

const title = 'Abdullah Sawan | React.js & Next.js Frontend Developer'
const description =
  'Abdullah Sawan is a React.js and Next.js frontend developer in Cairo, Egypt, building polished web interfaces and full-stack products.'
const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: siteUrl, alternates: { canonical: '/' } } : {}),
  title,
  description,
  applicationName: 'Abdullah Sawan Portfolio',
  keywords: [
    'Abdullah Sawan',
    'React.js developer',
    'Next.js developer',
    'Frontend developer in Cairo',
    'Egypt frontend developer',
    'Full-stack web developer',
    'React portfolio',
  ],
  authors: [{ name: 'Abdullah Sawan', url: 'https://linkedin.com/in/abdullah-sawan' }],
  creator: 'Abdullah Sawan',
  publisher: 'Abdullah Sawan',
  category: 'technology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ar_EG'],
    title,
    description,
    siteName: 'Abdullah Sawan Portfolio',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Abdullah Sawan — React.js and Next.js Frontend Developer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/opengraph-image'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  )
}
