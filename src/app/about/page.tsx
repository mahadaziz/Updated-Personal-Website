import { Layout } from '@/components/layout'
import { About } from '@/components/sections/about'
import { OPEN_GRAPH_IMAGE, OPEN_GRAPH_IMAGE_SIZE } from '@/config'
import type { Metadata } from 'next'

const title = 'About Me'
const description =
    'About Mahad Aziz, a full-stack developer (React, TypeScript, Python) who builds real-time software and AI agent workflows. Education, experience and skills.'

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/about' },
    openGraph: {
        title,
        description,
        images: [{ url: OPEN_GRAPH_IMAGE, ...OPEN_GRAPH_IMAGE_SIZE }],
    },
    twitter: {
        title,
        description,
        images: [OPEN_GRAPH_IMAGE],
    },
}

const AboutPage = () => {
    return (
        <Layout>
            <About level={1} />
        </Layout>
    )
}

export default AboutPage
