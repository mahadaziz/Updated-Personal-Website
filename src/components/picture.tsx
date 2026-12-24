import { fallbackOf, getImage, srcSetOf } from '@/lib/images'
import type { ComponentPropsWithoutRef } from 'react'

interface PictureProps extends Omit<ComponentPropsWithoutRef<'img'>, 'src' | 'srcSet' | 'width' | 'height'> {
    /** Path of the original, as written in src/data. */
    src: string
    alt: string
    /** How wide the picture is drawn, so the browser can pick a copy. */
    sizes: string
    /** Set on the one picture that should load first. */
    priority?: boolean
}

/**
 * A responsive image for a statically exported site. next/image cannot resize without a server,
 * so the copies are made ahead of time by scripts/images.mjs and offered here through srcset.
 */
export const Picture = ({ src, alt, sizes, priority, ...props }: PictureProps) => {
    const image = getImage(src)

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={fallbackOf(image)}
            srcSet={srcSetOf(image)}
            sizes={sizes}
            width={image.width}
            height={image.height}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            decoding="async"
            {...props}
        />
    )
}
