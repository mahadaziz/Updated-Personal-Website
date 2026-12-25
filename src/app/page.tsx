import { Layout } from '@/components/layout'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'
import type { Metadata } from 'next'

// Tells search engines which address is the real one: the site also answers on a vercel.app name.
export const metadata: Metadata = {
    alternates: { canonical: '/' },
}

const HomePage = () => {
    return (
        <Layout>
            <Hero />
            <About />
            <Projects featured />
            <Contact />
        </Layout>
    )
}

export default HomePage
