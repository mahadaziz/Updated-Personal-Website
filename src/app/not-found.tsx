import { Layout } from '@/components/layout'
import { Notice } from '@/components/notice'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Page Not Found',
}

const NotFound = () => {
    return (
        <Layout>
            <Notice title="Oops, page not found!">
                We apologize for any inconvenience caused. It seems that you are trying to access a page that has either
                been deleted or never existed.
            </Notice>
        </Layout>
    )
}

export default NotFound
