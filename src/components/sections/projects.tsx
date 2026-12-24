import { Disclosure } from '@/components/disclosure'
import { Heading, SectionTitle, type HeadingLevel } from '@/components/heading'
import { Lamp } from '@/components/lamp'
import { ProjectPicture } from '@/components/project-picture'
import { SentenceList } from '@/components/sentences'
import { Badge } from '@/components/ui/badge'
import { projects, type Project } from '@/data'
import { GITHUB_PROFILE_URL } from '@/data/links'
import { splitSentences } from '@/lib/sentences'
import { projectAnchor } from '@/lib/slug'

const external = { target: '_blank', rel: 'noopener noreferrer' } as const

/**
 * Where a project can be seen and read. A live demo carries the red tally, the same as its tile
 * on the wall. These stay in view whether or not the description is unfolded.
 */
const ProjectLinks = ({ project }: { project: Project }) => (
    <div className="flex flex-wrap items-center gap-2">
        {project.demo && (
            <a
                href={project.demo}
                {...external}
                className="label-strip h-9 px-3 transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)]"
            >
                <Lamp tally="live" />
                Live Demo
                <span aria-hidden className="icon-[tabler--external-link] size-4 text-screen-ink-2" />
            </a>
        )}
        {project.status.link ? (
            <a
                href={project.status.link}
                {...external}
                className="inline-flex h-9 items-center gap-2 rounded-sm border border-line-strong px-3 text-[0.875rem] type-label transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)]"
            >
                {project.status.text}
                <span aria-hidden className="icon-[tabler--external-link] size-4 text-ink-2" />
            </a>
        ) : (
            <span className="text-[0.875rem] type-label text-ink-2">{project.status.text}</span>
        )}
    </div>
)

interface ProjectProps {
    project: Project
    level: HeadingLevel
}

/** A featured project: its picture as large as the column allows, and the description beside it. */
const FeaturedProject = ({ project, level, folded }: ProjectProps & { folded: boolean }) => {
    const anchor = projectAnchor(project.title)
    const [lead, ...rest] = splitSentences(project.description)

    return (
        <article
            id={anchor}
            className="grid -scroll-mt-4 gap-x-10 gap-y-5 border-t border-line py-8 lg:grid-cols-12 lg:py-10"
        >
            <ProjectPicture
                src={project.image}
                title={project.title}
                live={Boolean(project.demo)}
                sizes="(min-width: 64rem) 34rem, 100vw"
                className={folded ? 'lg:col-span-5 lg:self-start' : 'lg:sticky lg:top-20 lg:col-span-5 lg:self-start'}
            />
            <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <Heading level={level} className="text-2xl leading-tight font-bold">
                        {project.title}
                    </Heading>
                    {project.note && <Badge variant="outline">{project.note}</Badge>}
                </div>
                <ProjectLinks project={project} />
                <p className="measure text-[1.0625rem] leading-[1.55] font-medium">{lead}</p>
                {rest.length > 0 &&
                    (folded ? (
                        <Disclosure anchor={anchor} label="Details" about={project.title}>
                            <SentenceList sentences={rest} />
                        </Disclosure>
                    ) : (
                        <SentenceList sentences={rest} />
                    ))}
            </div>
        </article>
    )
}

/** Everything else: a small picture, the description as running text, and the link. */
const CompactProject = ({ project, level }: ProjectProps) => {
    const [lead, ...rest] = splitSentences(project.description)

    return (
        <article
            id={projectAnchor(project.title)}
            className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 rounded-md bg-surface p-3 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
        >
            <ProjectPicture src={project.image} title={project.title} sizes="8.5rem" compact className="self-start" />
            <div className="flex min-w-0 flex-col items-start gap-2.5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                    <Heading level={level} className="text-[1.0625rem] leading-snug font-bold">
                        {project.title}
                    </Heading>
                    {project.note && <Badge variant="outline">{project.note}</Badge>}
                </div>
                <p className="text-[0.9375rem] leading-[1.5] text-ink-2">
                    <span className="font-medium text-ink">{lead}</span>
                    {rest.length > 0 && ` ${rest.join(' ')}`}
                </p>
                <div className="mt-auto pt-1">
                    <ProjectLinks project={project} />
                </div>
            </div>
        </article>
    )
}

export interface ProjectsSectionProps {
    /** Home page: the featured projects only, with the long descriptions folded. */
    featured?: boolean
    /** 1 when this is the whole page, 2 when it is a section of the home page. */
    level?: 1 | 2
}

export const Projects = ({ featured, level = 2 }: ProjectsSectionProps) => {
    const item = (level + 1) as HeadingLevel
    const first = projects.filter((project) => project.isFeatured)
    const others = projects.filter((project) => !project.isFeatured)

    return (
        <section id="projects" className="page py-10 lg:py-14">
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-4">
                <SectionTitle level={level}>{featured && 'Featured '}Projects</SectionTitle>
                <a
                    href={GITHUB_PROFILE_URL}
                    {...external}
                    className="text-link inline-flex items-center gap-1.5 font-semibold"
                >
                    View on GitHub
                    <span aria-hidden className="icon-[tabler--external-link] size-4 text-ink-2" />
                </a>
            </div>
            <p className="measure pb-8 text-[1.0625rem] leading-[1.6] text-ink-2">
                Here are some of the projects I&apos;ve worked on. You can find more on my GitHub profile.
            </p>

            {first.map((project) => (
                <FeaturedProject key={project.title} project={project} level={item} folded={Boolean(featured)} />
            ))}

            {!featured && others.length > 0 && (
                <div className="grid gap-1.5 border-t border-line pt-8 lg:grid-cols-2 lg:pt-10">
                    {others.map((project) => (
                        <CompactProject key={project.title} project={project} level={item} />
                    ))}
                </div>
            )}
        </section>
    )
}
