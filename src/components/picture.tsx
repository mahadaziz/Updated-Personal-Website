import { avifSrcSetOf, fallbackOf, getImage, srcSetOf } from '@/lib/images'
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
 * so the copies are made ahead of time by scripts/images.mjs and offered here through srcset:
 * AVIF first, and WebP for browsers that cannot read it. The <picture> around the image takes no
 * part in layout (see globals.css), so className and style apply as if the <img> stood alone.
 */
export const Picture = ({ src, alt, sizes, priority, ...props }: PictureProps) => {
    const image = getImage(src)
    const avif = avifSrcSetOf(image)

    return (
        <picture>
            {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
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
        </picture>
    )
}
