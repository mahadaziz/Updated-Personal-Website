import { Lamp } from '@/components/lamp'
import { Picture } from '@/components/picture'
import { getImage } from '@/lib/images'
import { cn } from '@/lib/utils'

interface ProjectPictureProps {
    /** Path of the original, as written in src/data/projects.ts. */
    src: string
    title: string
    /** Lights the red tally: the project has a live demo. */
    live?: boolean
    sizes: string
    /** Small version for the compact list: no label strip. */
    compact?: boolean
    className?: string
}

/**
 * A project's picture in the same frame as a tile on the wall, with its label under it. Here it
 * is never cropped, whatever its shape, and it opens at full size in a new tab, where the
 * browser's own zoom makes the small text in the diagrams readable.
 */
export const ProjectPicture = ({ src, title, live, sizes, compact, className }: ProjectPictureProps) => {
    const image = getImage(src)

    return (
        <figure className={cn('overflow-hidden rounded-md bg-screen', className)}>
            <a
                href={image.full.src}
                target="_blank"
                rel="noopener"
                aria-label={`${title}: open the picture at full size`}
                className="group relative block -outline-offset-3"
                style={{ background: image.background ?? '#000' }}
            >
                <Picture
                    src={src}
                    alt=""
                    sizes={sizes}
                    className={cn('mx-auto block h-auto w-full object-contain', compact ? 'max-h-40' : 'max-h-[34rem]')}
                    style={{ aspectRatio: `${image.width} / ${image.height}` }}
                />
                <span
                    aria-hidden
                    className="absolute inset-0 rounded-t-md opacity-0 shadow-[inset_0_0_0_2px_var(--lamp-ready)] transition-opacity duration-150 group-hover:opacity-100"
                />
            </a>
            {!compact && (
                <figcaption aria-hidden className="label-strip flex rounded-none">
                    <Lamp tally={live ? 'live' : undefined} />
                    <span className="truncate">{title}</span>
                    <span className="ml-auto icon-[tabler--arrows-maximize] size-4 flex-none text-screen-ink-2" />
                </figcaption>
            )}
        </figure>
    )
}
