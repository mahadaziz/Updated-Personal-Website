import manifest from '@/data/images.generated.json'

/** One resized copy: a WebP file, and the same picture as AVIF where that came out smaller. */
export interface ImageCopy {
    w: number
    src: string
    avif?: string
}

export interface GeneratedImage {
    /** Size of the original, in pixels. */
    width: number
    height: number
    /** Resized copies, narrowest first. */
    variants: ImageCopy[]
    /** The copy people get when they open the picture at full size. */
    full: { src: string; width: number; height: number }
    /**
     * The same again with the top and bottom cut off, for a picture that phones only ever show
     * part of. `focus` is which part was kept, on the wall's scale (0 the top, 0.5 the middle).
     */
    phone?: { width: number; height: number; focus: number; variants: ImageCopy[] }
    /** Border colour of flat artwork, or null for photos and busy screenshots. */
    background: string | null
    hash: string
}

/**
 * Looks up the resized copies of an image. `key` is the path the original would have under
 * public/, for example "/images/projects/collabspace.png"; the file itself lives in assets/.
 */
export const getImage = (key: string): GeneratedImage => {
    const image = (manifest as Record<string, GeneratedImage>)[key]
    if (!image) {
        throw new Error(`No resized copies of "${key}". Put the original at assets${key} and run "pnpm images".`)
    }
    return image
}

export const srcSetOf = (image: { variants: ImageCopy[] }): string =>
    image.variants.map((variant) => `${variant.src} ${variant.w}w`).join(', ')

/** The AVIF copies, for browsers that can read them. Undefined when the image has none. */
export const avifSrcSetOf = (image: { variants: ImageCopy[] }): string | undefined =>
    image.variants.every((variant) => variant.avif)
        ? image.variants.map((variant) => `${variant.avif} ${variant.w}w`).join(', ')
        : undefined

/** A mid-sized copy for browsers that ignore srcset. */
export const fallbackOf = (image: GeneratedImage): string =>
    (image.variants.find((variant) => variant.w >= 720) ?? image.variants[image.variants.length - 1]).src
