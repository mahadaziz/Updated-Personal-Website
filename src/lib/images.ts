import manifest from '@/data/images.generated.json'

export interface GeneratedImage {
    /** Size of the original, in pixels. */
    width: number
    height: number
    /** Resized copies, narrowest first. */
    variants: { w: number; src: string }[]
    /** The copy people get when they open the picture at full size. */
    full: { src: string; width: number; height: number }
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

export const srcSetOf = (image: GeneratedImage): string =>
    image.variants.map((variant) => `${variant.src} ${variant.w}w`).join(', ')

/** A mid-sized copy for browsers that ignore srcset. */
export const fallbackOf = (image: GeneratedImage): string =>
    (image.variants.find((variant) => variant.w >= 720) ?? image.variants[image.variants.length - 1]).src
