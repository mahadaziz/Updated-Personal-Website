import { SkillsCarousel } from '@/components/skills-carousel'
import { Typography } from '@/components/typography'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { biography, education, experience } from '@/data'
import NextLink from 'next/link'

export const About = () => {
    return (
        <section className="flex flex-col space-y-8 py-4">
            <Typography variant="h1" underline>
                📝 About Me
            </Typography>
            <div className="flex flex-col space-y-6">
                <Typography variant="h2">Summary</Typography>
                <p className="text-lg text-muted-foreground">
                    Full-stack developer (React, TypeScript, Python) who builds real-time software and the AI agent
                    workflows that help ship it. For over three years at Evertz Microsystems I built tools that
                    broadcasters use to monitor and control live video, from React/TypeScript editors and an Electron
                    desktop app down to the async Python drivers that talk to the hardware. I merged 140 pull requests
                    across 7 repositories, owned a hardware integration end to end, and grew its driver&apos;s test
                    suite from 1 test to 83. Outside of work I build open-source AI tooling, like a Claude Code workflow
                    that takes issues to reviewed pull requests and a local-LLM pipeline that writes grounded work logs,
                    alongside backend projects on concurrency and distributed systems. I enjoy following a bug from a
                    React component down to a network protocol and back.
                </p>
                <p className="text-lg">
                    I&apos;m currently <span className="font-semibold text-primary">open to new roles</span> in
                    full-stack, front-end and AI engineering.{' '}
                    <NextLink href="/contact" className="underline underline-offset-4 hover:text-primary">
                        Let&apos;s talk
                    </NextLink>
                    .
                </p>
            </div>
            <div className="flex flex-col space-y-6">
                <Typography variant="h2">Education</Typography>
                <div className="flex flex-col gap-3">
                    {education.map((item) => (
                        <div key={item.title} className="flex flex-col space-y-2 border-l-4 border-primary pl-4">
                            <Typography variant="h3">{item.title}</Typography>
                            <p className="text-md text-muted-foreground">{item.subtitle}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-6">
                <Typography variant="h2">Work Experience</Typography>
                <div className="flex flex-col gap-3">
                    {experience.map((item) => (
                        <div key={item.title} className="flex flex-col space-y-2 border-l-4 border-primary pl-4">
                            <Typography variant="h3">{item.title}</Typography>
                            <p className="text-md text-muted-foreground">{item.subtitle}</p>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-6">
                <Typography variant="h2">Extra-Curriculars</Typography>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {biography.map((item) => (
                        <Card key={item.year} className="w-full">
                            <CardHeader>
                                <CardTitle>{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p>{item.year}</p>
                                <CardDescription>{item.description}</CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
            <div className="flex flex-col space-y-6">
                <Typography variant="h2">My Skills</Typography>
                <SkillsCarousel />
            </div>
        </section>
    )
}
