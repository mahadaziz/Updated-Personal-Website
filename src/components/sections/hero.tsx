import { Lamp } from '@/components/lamp'
import { Button } from '@/components/ui/button'
import { Wall, type WallPicture, type WallTile } from '@/components/wall/wall'
import { projects } from '@/data'
import { RESUME_URL } from '@/data/links'
import { avifSrcSetOf, fallbackOf, getImage, srcSetOf } from '@/lib/images'
import { projectAnchor } from '@/lib/slug'
import NextLink from 'next/link'

const PORTRAIT = '/images/profilepic.jpg'
const WALL_PROJECTS = 7

const pictureOf = (key: string, fit: { zoomX: number; zoomY: number; focus: number }): WallPicture => {
    const image = getImage(key)
    const { phone } = image
    if (phone && phone.focus !== fit.focus) {
        throw new Error(
            `"${key}" is cropped for phones around ${phone.focus} but shown around ${fit.focus}. Make PHONE_CROPS in scripts/images.mjs agree and run "pnpm images".`,
        )
    }

    return {
        src: fallbackOf(image),
        srcSet: srcSetOf(image),
        avifSrcSet: avifSrcSetOf(image),
        width: image.width,
        height: image.height,
        background: image.background,
        ...fit,
        phone: phone && {
            srcSet: srcSetOf(phone),
            avifSrcSet: avifSrcSetOf(phone),
            width: phone.width,
            height: phone.height,
            // Part of the cropping the wall allows is already done in the file.
            zoomY: (fit.zoomY * (image.width / image.height)) / (phone.width / phone.height),
        },
    }
}

/**
 * The top of the home page: the wall, and beside it (under it on small screens) the
 * introduction and the three things a visitor is most likely to want.
 */
export const Hero = () => {
    const featured = projects.filter((project) => project.isFeatured)
    // Projects marked isFullWidth take the three larger slots; the rest follow in data order.
    const onWall = [
        ...featured.filter((project) => project.isFullWidth),
        ...featured.filter((project) => !project.isFullWidth),
    ].slice(0, WALL_PROJECTS)

    const tiles: WallTile[] = [
        {
            id: 'portrait',
            title: 'Mahad Aziz',
            picture: { ...pictureOf(PORTRAIT, { zoomX: 1.15, zoomY: 1.8, focus: 0.42 }), photo: true },
        },
        ...onWall.map((project) => {
            const image = getImage(project.image)
            const tall = image.height > image.width

            return {
                id: projectAnchor(project.title),
                title: project.title,
                href: `#${projectAnchor(project.title)}`,
                live: Boolean(project.demo),
                // When a tile crops its picture, keep the top: that is where a diagram's title is,
                // and the only part of a tall screenshot that makes sense in a wide tile. The sides
                // are hardly cropped at all, because that cuts words in half.
                picture: pictureOf(
                    project.image,
                    tall ? { zoomX: 1.06, zoomY: 3, focus: 0 } : { zoomX: 1.06, zoomY: 1.5, focus: 0.3 },
                ),
            }
        }),
    ]

    return (
        <section className="page pt-4 pb-10 md:pt-6 lg:pb-14">
            <div className="hero">
                <Wall
                    tiles={tiles}
                    portraitId="portrait"
                    greeting="Hi, I'm"
                    name="Mahad Aziz"
                    portraitAlt="Portrait of Mahad Aziz"
                />
                <div className="hero-intro">
                    <div className="flex flex-col items-start gap-5">
                        <NextLink
                            href="/contact"
                            className="label-strip transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)]"
                        >
                            <Lamp tally="ready" pulse />
                            <span className="sm:hidden">Open to new roles</span>
                            <span className="hidden sm:inline">
                                Open to full-stack, front-end &amp; AI engineering roles
                            </span>
                        </NextLink>
                        <div className="flex flex-col gap-3">
                            <p className="measure text-[1.0625rem] leading-[1.6] xl:text-lg xl:leading-[1.6]">
                                Full-stack developer (React, TypeScript, Python) who builds real-time software and the
                                AI agent workflows that help ship it. Most recently a Junior Software Engineer at Evertz
                                Microsystems, where I merged 140 pull requests across live broadcast video tools.
                            </p>
                            {/* Two pieces that each stay whole, so a narrow column breaks between them. */}
                            <p className="measure text-[0.9375rem] leading-normal text-ink-2">
                                <span className="inline-block">Based in the Greater Toronto Area.</span>{' '}
                                <span className="inline-block">U.S. and Canadian citizen.</span>
                            </p>
                        </div>
                    </div>
                    <div className="hero-actions">
                        <Button asChild className="col-span-2">
                            <a href={RESUME_URL} download>
                                Download Resume
                                <span aria-hidden className="icon-[tabler--download] size-5" />
                            </a>
                        </Button>
                        <Button asChild variant="secondary">
                            <NextLink href="/projects">View Projects</NextLink>
                        </Button>
                        <Button asChild variant="outline">
                            <NextLink href="/contact">
                                Contact Me
                                <span aria-hidden className="icon-[tabler--mail-fast] size-5" />
                            </NextLink>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
