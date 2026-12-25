import { ThemeProvider } from '@/components/theme-provider'
import { BASE_URL, OPEN_GRAPH_IMAGE, OPEN_GRAPH_IMAGE_SIZE } from '@/config'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo } from 'next/font/google'
import { ReactNode } from 'react'
import '@/styles/globals.css'

// One variable family for the whole site. The width axis is what lets the name run wide, the
// tile labels run condensed and the reading text stay normal.
const archivo = Archivo({
    subsets: ['latin'],
    axes: ['wdth'],
    display: 'swap',
    variable: '--font-archivo',
})

const title = 'Mahad Aziz'
const description =
    "Hello! I'm Mahad Aziz, a full-stack developer (React, TypeScript, Python) who builds real-time software and AI agent workflows. Explore my projects, and get in touch: I'm open to new roles."
const url = BASE_URL

export const metadata: Metadata = {
    title: {
        template: `${title} - %s`,
        default: `${title} - Personal Website`,
    },
    description,
    authors: [
        {
            name: title,
            url,
        },
    ],
    icons: {
        icon: [
            { url: '/favicon.ico', sizes: '32x32' },
            { url: '/icon.svg', type: 'image/svg+xml' },
        ],
        shortcut: '/favicon.ico',
        apple: '/apple-touch-icon.png',
        other: {
            rel: 'apple-chrome-512x512',
            url: '/android-chrome-512x512.png',
        },
    },
    metadataBase: new URL(url),
    openGraph: {
        title: {
            template: `${title} - %s`,
            default: `${title} - Personal Website`,
        },
        description,
        url,
        siteName: title,
        images: [{ url: OPEN_GRAPH_IMAGE, ...OPEN_GRAPH_IMAGE_SIZE }],
        locale: 'en_US',
        type: 'website',
    },
    twitter: {
        card: 'summary_large_image',
        title: {
            template: `${title} - %s`,
            default: `${title} - Personal Website`,
        },
        description,
        images: [OPEN_GRAPH_IMAGE], // or an array of images
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#e4e4e4' },
        { media: '(prefers-color-scheme: dark)', color: '#1a1a1a' },
    ],
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5, // Update the maximumScale to allow zooming up to 5x
    userScalable: true, // Enable user scalability
}

interface RootLayoutProps {
    children: ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
    return (
        <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={archivo.variable}>
            <head>
                <meta charSet="utf-8" />
                <meta
                    name="keywords"
                    content="Mahad Aziz, Full Stack Developer, Software Developer, AI Engineer, React, TypeScript, Python, Claude Code, AI Agents, Portfolio, GitHub"
                />
            </head>
            <body>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                    {children}
                </ThemeProvider>
                {/* Counts page views on Vercel, without cookies. It fetches its script after the page is up. */}
                <Analytics />
            </body>
        </html>
    )
}

export default RootLayout
