import { Layout } from '@/components/layout'
import { Contact } from '@/components/sections/contact'
import { OPEN_GRAPH_IMAGE, OPEN_GRAPH_IMAGE_SIZE } from '@/config'
import type { Metadata } from 'next'

const title = "Let's Connect"
const description =
    'Get in touch with Mahad Aziz, a full-stack developer open to new roles in full-stack, front-end and AI engineering. Reach out on LinkedIn, GitHub or by email.'

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: '/contact' },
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

const ContactPage = () => {
    return (
        <Layout>
            <Contact level={1} />
        </Layout>
    )
}

export default ContactPage
