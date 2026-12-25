import { Layout } from '@/components/layout'
import { Projects } from '@/components/sections/projects'
import { OPEN_GRAPH_IMAGE, OPEN_GRAPH_IMAGE_SIZE } from '@/config'
import type { Metadata } from 'next'

const title = 'Projects'
const description =
    'Projects by Mahad Aziz, from AI agent workflows and local-LLM pipelines to real-time collaborative editing, distributed rate limiting and concurrency-safe booking APIs.'

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/projects' },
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

const ProjectsPage = () => {
    return (
        <Layout>
            <Projects level={1} />
        </Layout>
    )
}

export default ProjectsPage
