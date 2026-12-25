import { Heading, PartTitle, SectionTitle, type HeadingLevel } from '@/components/heading'
import { Lamp } from '@/components/lamp'
import { Skills } from '@/components/sections/skills'
import { Sentences } from '@/components/sentences'
import { biography, education, experience } from '@/data'
import NextLink from 'next/link'
import type { ReactNode } from 'react'

interface PartProps {
    title: string
    level: HeadingLevel
    children: ReactNode
}

/** One part of the section: its title in a narrow column, its content beside it. */
const Part = ({ title, level, children }: PartProps) => (
    <div className="grid gap-x-12 gap-y-5 border-t border-line py-8 lg:grid-cols-[11rem_minmax(0,1fr)] lg:py-10">
        <PartTitle level={level} className="lg:sticky lg:top-20 lg:self-start">
            {title}
        </PartTitle>
        <div className="min-w-0">{children}</div>
    </div>
)

interface EntryProps {
    level: HeadingLevel
    title: string
    date: string
    /** Who it was with or where, under the title. */
    children: ReactNode
    description: string
}

/** A job, a degree or an activity: what and when on one line, then the description. */
const Entry = ({ level, title, date, children, description }: EntryProps) => (
    <article className="flex max-w-208 flex-col gap-4">
        <header className="grid gap-x-8 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline">
            <Heading level={level} className="text-xl leading-snug font-bold">
                {title}
            </Heading>
            <p className="text-[0.9375rem] type-meta text-ink-2 sm:text-right">{date}</p>
            <div className="flex flex-wrap gap-x-3 text-[0.9688rem] text-ink-2 sm:col-span-2">{children}</div>
        </header>
        <Sentences text={description} />
    </article>
)

interface AboutProps {
    /** 1 when this is the whole page, 2 when it is a section of the home page. */
    level?: 1 | 2
}

export const About = ({ level = 2 }: AboutProps) => {
    const part = (level + 1) as HeadingLevel
    const entry = (level + 2) as HeadingLevel

    return (
        <section id="about" className="page py-10 lg:py-14">
            <SectionTitle level={level} className="pb-8">
                About Me
            </SectionTitle>

            <Part title="Summary" level={part}>
                <div className="flex measure flex-col gap-5 text-[1.0625rem] leading-[1.65]">
                    <p>
                        Full-stack developer (React, TypeScript, Python) who builds real-time software and the AI agent
                        workflows that help ship it. For over four years at Evertz Microsystems I built tools that
                        broadcasters use to monitor and control live video, from React/TypeScript editors and an
                        Electron desktop app down to the async Python drivers that talk to the hardware. I merged 140
                        pull requests across 7 repositories, owned a hardware integration end to end, and grew its
                        driver&apos;s test suite from 1 test to 83. Outside of work I build open-source AI tooling, like
                        a Claude Code workflow that takes issues to reviewed pull requests and a local-LLM pipeline that
                        writes grounded work logs, alongside backend projects on concurrency and distributed systems. I
                        enjoy following a bug from a React component down to a network protocol and back.
                    </p>
                    <p>
                        I&apos;m currently{' '}
                        <span className="font-bold whitespace-nowrap">
                            <Lamp tally="ready" className="mr-1.5 mb-px ml-1" />
                            open to new roles
                        </span>{' '}
                        in full-stack, front-end and AI engineering. I&apos;m based in the Greater Toronto Area and
                        I&apos;m a U.S. and Canadian citizen.{' '}
                        <NextLink href="/contact" className="text-link font-semibold">
                            Let&apos;s talk
                        </NextLink>
                        .
                    </p>
                </div>
            </Part>

            <Part title="Education" level={part}>
                <div className="flex flex-col gap-10">
                    {education.map((item) => (
                        <Entry
                            key={item.institution}
                            level={entry}
                            title={item.institution}
                            date={item.date}
                            description={item.description}
                        >
                            <span>{item.location}</span>
                            <span className="basis-full font-semibold text-ink">
                                {item.credential}
                                {item.result && (
                                    <span className="ml-3 inline-block rounded-sm border border-line-strong px-1.5 text-[0.875rem] type-meta font-medium text-ink-2">
                                        {item.result}
                                    </span>
                                )}
                            </span>
                        </Entry>
                    ))}
                </div>
            </Part>

            <Part title="Work Experience" level={part}>
                <div className="flex flex-col gap-10">
                    {experience.map((item) => (
                        <Entry
                            key={`${item.role} ${item.date}`}
                            level={entry}
                            title={item.role}
                            date={item.date}
                            description={item.description}
                        >
                            <span className="font-semibold text-ink">{item.organization}</span>
                            <span>{item.location}</span>
                        </Entry>
                    ))}
                </div>
            </Part>

            <Part title="Extracurriculars" level={part}>
                <div className="flex flex-col gap-10">
                    {biography.map((item) => (
                        <Entry
                            key={`${item.role} ${item.date}`}
                            level={entry}
                            title={item.role}
                            date={item.date}
                            description={item.description}
                        >
                            <span className="font-semibold text-ink">{item.organization}</span>
                        </Entry>
                    ))}
                </div>
            </Part>

            <Part title="My Skills" level={part}>
                <Skills level={entry} />
            </Part>
        </section>
    )
}
