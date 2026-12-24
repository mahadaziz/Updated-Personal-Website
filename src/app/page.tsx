import { Layout } from '@/components/layout'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Hero } from '@/components/sections/hero'
import { Projects } from '@/components/sections/projects'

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
