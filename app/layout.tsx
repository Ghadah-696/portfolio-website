import type { Metadata, Viewport } from 'next'
import { Inter, IBM_Plex_Sans_Arabic } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({ 
  subsets: ["arabic"],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ghada.Dev | Full Stack Laravel & SaaS Developer',
  description: 'Professional Full Stack Developer specializing in Laravel, SaaS platforms, custom web systems, and payment integrations.',
  keywords: ['Laravel', 'PHP', 'SaaS', 'Full Stack Developer', 'Web Systems', 'API Integration', 'Ghada Abdullah'],
  authors: [{ name: 'Ghada Abdullah' }],
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Ghada.Dev | Full Stack Laravel & SaaS Developer',
    description: 'Building scalable SaaS applications, custom web platforms, and reliable payment integrations.',
    siteName: 'Ghada.Dev',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Ghada Abdullah Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ghada.Dev | Full Stack Laravel & SaaS Developer',
    description: 'Building scalable SaaS applications and modern web systems.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#0f172a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.variable} ${ibmPlexArabic.variable} font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-primary`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="ghada-dev-theme"
        >
          {children}
        </ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
