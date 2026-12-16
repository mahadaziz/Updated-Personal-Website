import { Layout } from '@/components/layout'
import { About } from '@/components/sections/about'
import { Contact } from '@/components/sections/contact'
import { Projects } from '@/components/sections/projects'
import { Typography } from '@/components/typography'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import NextLink from 'next/link'

const HomePage = () => {
    return (
        <Layout>
            <section className="flex flex-col-reverse items-center justify-between space-x-6 py-12 lg:flex-row">
                <div className="flex flex-col items-center space-y-6 text-center lg:items-start lg:text-left">
                    <NextLink href="/contact" aria-label="Open to work: get in touch">
                        <Badge
                            variant="outline"
                            className="gap-2 rounded-full px-3 py-1 text-sm font-medium hover:bg-accent"
                        >
                            <span className="relative flex size-2">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
                                <span className="relative inline-flex size-2 rounded-full bg-green-500" />
                            </span>
                            <span className="sm:hidden">Open to new roles</span>
                            <span className="hidden sm:inline">
                                Open to full-stack, front-end &amp; AI engineering roles
                            </span>
                        </Badge>
                    </NextLink>
                    <div className="flex items-baseline space-x-1 space-y-6 lg:flex-col lg:space-x-0">
                        <span aria-hidden className="text-2xl md:text-4xl lg:text-5xl">
                            👋
                        </span>
                        <Typography
                            variant="h1"
                            className="text-base sm:text-xl md:text-3xl lg:text-5xl font-bold leading-none tracking-tight"
                        >
                            Hi, I&apos;m <span className="text-primary">Mahad Aziz</span>
                        </Typography>
                    </div>
                    <p className="text-md text-muted-foreground">
                        Full-stack developer (React, TypeScript, Python) who builds real-time software and the AI agent
                        workflows that help ship it. Most recently a Junior Software Engineer at Evertz Microsystems,
                        where I merged 140 pull requests across live broadcast video tools.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4 lg:justify-start">
                        <a href="/MahadAzizResume.pdf" download>
                            <Button className="text-primary-foreground" aria-label="Download Resume">
                                Download Resume
                                <span className="icon-[tabler--download] size-6" />
                            </Button>
                        </a>
                        <NextLink href="/projects">
                            <Button variant="secondary" className="gap-2" aria-label="View Projects">
                                View Projects
                            </Button>
                        </NextLink>
                        <NextLink href="/contact">
                            <Button variant="outline" className="gap-2" aria-label="Contact Me">
                                Contact Me
                                <span className="icon-[tabler--mail-fast] size-6" />
                            </Button>
                        </NextLink>
                    </div>
                </div>
                <Image
                    src="/images/profilepic.jpg"
                    alt="Profile"
                    width={500}
                    height={500}
                    className="size-[300px] rounded-xl md:size-[450px] lg:size-[500px]"
                    priority
                />
            </section>
            <About />
            <Projects featured />
            <Contact />
        </Layout>
    )
}

export default HomePage
