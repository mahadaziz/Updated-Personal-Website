import { ThemeProvider } from '@/components/theme-provider'
import { BASE_URL, OPEN_GRAPH_IMAGE } from '@/config'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { ReactNode } from 'react'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

const title = 'Mahad Aziz'
const description =
    "👋 Hello! I'm Mahad Aziz, a full-stack developer (React, TypeScript, Python) who builds real-time software and AI agent workflows. Explore my projects, and get in touch: I'm open to new roles."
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
        icon: '/favicon.ico',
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
        images: [
            {
                url: OPEN_GRAPH_IMAGE, // or an array of images
                width: 1280,
                height: 800,
            },
        ],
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
    themeColor: '#2563EB',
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
        <html lang="en" suppressHydrationWarning>
            <head>
                <meta charSet="utf-8" />
                <meta
                    name="keywords"
                    content="Mahad Aziz, Full Stack Developer, Software Developer, AI Engineer, React, TypeScript, Python, Claude Code, AI Agents, Portfolio, GitHub"
                />
            </head>
            <body className={inter.className}>
                <ThemeProvider attribute="class" enableSystem disableTransitionOnChange>
                    {children}
                </ThemeProvider>
            </body>
        </html>
    )
}

export default RootLayout
