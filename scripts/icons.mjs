// Draws the site's icons from assets/icon.svg: the browser tab icons, the home-screen icons and
// favicon.ico. Run it with `pnpm icons` after changing the drawing; the results are committed.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const source = path.join(root, 'assets', 'icon.svg')
const out = (name) => path.join(root, 'public', name)

const svg = readFileSync(source, 'utf8')
const BACKGROUND = '#141414'

/** The drawing with its rounded corners, for places that show the icon as it is. */
const rounded = (size) =>
    sharp(Buffer.from(svg), { density: (72 * size) / 16 })
        .resize(size, size)
        .png()
        .toBuffer()

/**
 * Phones cut the icon to their own shape, so these fill the square with the background and
 * keep the drawing inside the middle, where no mask reaches.
 */
const padded = async (size, scale = 0.78) => {
    const inner = Math.round(size * scale)
    const drawing = await sharp(Buffer.from(svg.replace(/rx="3"/, 'rx="0"')), { density: (72 * inner) / 16 })
        .resize(inner, inner)
        .png()
        .toBuffer()
    return sharp({ create: { width: size, height: size, channels: 4, background: BACKGROUND } })
        .composite([{ input: drawing, gravity: 'centre' }])
        .flatten({ background: BACKGROUND })
        .png()
        .toBuffer()
}

/** An .ico file is a small directory followed by the pictures, which may be PNGs as they are. */
const ico = (pictures) => {
    const header = Buffer.alloc(6)
    header.writeUInt16LE(1, 2)
    header.writeUInt16LE(pictures.length, 4)

    let offset = 6 + 16 * pictures.length
    const entries = pictures.map(({ size, data }) => {
        const entry = Buffer.alloc(16)
        entry.writeUInt8(size === 256 ? 0 : size, 0)
        entry.writeUInt8(size === 256 ? 0 : size, 1)
        entry.writeUInt16LE(1, 4)
        entry.writeUInt16LE(32, 6)
        entry.writeUInt32LE(data.length, 8)
        entry.writeUInt32LE(offset, 12)
        offset += data.length
        return entry
    })

    return Buffer.concat([header, ...entries, ...pictures.map(({ data }) => data)])
}

writeFileSync(out('favicon-16x16.png'), await rounded(16))
writeFileSync(out('favicon-32x32.png'), await rounded(32))
writeFileSync(
    out('favicon.ico'),
    ico(await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await rounded(size) })))),
)
writeFileSync(out('apple-touch-icon.png'), await padded(180))
writeFileSync(out('android-chrome-192x192.png'), await padded(192))
writeFileSync(out('android-chrome-512x512.png'), await padded(512))
copyFileSync(source, out('icon.svg'))

console.log('icons: wrote 7 files to public/')
