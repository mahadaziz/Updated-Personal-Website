// Static export cannot resize images at request time, so this script does it ahead of time.
//
// Originals live in assets/images (never deployed). For each one it writes copies at a few widths
// plus a full-size copy to public/images/gen, and records them in src/data/images.generated.json,
// which <Picture> reads to build srcset. Each width is written twice: as AVIF, which most browsers
// take and which is a third to a half smaller, and as WebP for the ones that cannot read AVIF.
//
// It runs before every build and is a no-op when nothing changed, so adding a picture is:
// drop the original in assets/images, reference it from src/data, build.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const sourceDir = path.join(root, 'assets', 'images')
const outDir = path.join(root, 'public', 'images', 'gen')
const manifestPath = path.join(root, 'src', 'data', 'images.generated.json')

// Bump when the encoding settings below change, to regenerate everything.
const RECIPE = 5
const WIDTHS = [240, 480, 720, 1080, 1600]
const FULL_MAX_WIDTH = 2400
const PHOTO_FORMATS = new Set(['jpeg', 'jpg'])

// Pictures that a phone only ever shows part of get a second set of copies with the rest cut off.
// The main picture of the wall is no taller than 4:5 on a phone, so the 9:16 portrait always loses
// its top and bottom there, and leaving them out of the file makes the first picture a phone
// fetches a quarter smaller. `ratio` is the width over height that is kept: a little taller than
// 4:5, so nothing a phone can show is missing. `focus` is which part survives, and has to be the
// number the wall crops by (0 keeps the top, 0.5 the middle); hero.tsx checks that it is.
// `extraWidths` adds copies between the usual ones: on the widest phones the main picture is about
// 400 px across, which at 2x is just past the 720 copy, and without an 800 they fetch the 1080.
const PHONE_CROPS = {
    '/images/profilepic.jpg': { ratio: 0.78, focus: 0.42, extraWidths: [800] },
}

const walk = (dir) =>
    readdirSync(dir).flatMap((name) => {
        if (name.startsWith('_') || name.startsWith('.')) return []
        const file = path.join(dir, name)
        return statSync(file).isDirectory() ? walk(file) : [file]
    })

const toHex = ({ r, g, b }) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')

// Flat artwork (diagrams, UI on a solid background) reports its border colour, so a tile can
// continue that colour behind the picture instead of showing black bars.
const edgeColour = async (sharp, input) => {
    const size = 64
    const { data, info } = await sharp(input)
        .rotate()
        .resize(size, size, { fit: 'fill' })
        .flatten({ background: '#000000' })
        .raw()
        .toBuffer({ resolveWithObject: true })
    const edge = []
    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            if (x > 1 && x < size - 2 && y > 1 && y < size - 2) continue
            const i = (y * size + x) * info.channels
            edge.push([data[i], data[i + 1], data[i + 2]])
        }
    }
    const mean = [0, 1, 2].map((c) => edge.reduce((sum, px) => sum + px[c], 0) / edge.length)
    const spread = Math.sqrt(
        edge.reduce((sum, px) => sum + px.reduce((s, v, c) => s + (v - mean[c]) ** 2, 0), 0) / edge.length,
    )
    return spread < 12 ? toHex({ r: mean[0], g: mean[1], b: mean[2] }) : null
}

/** Every file an image's manifest entry points at. */
const outputsOf = (entry) =>
    [...entry.variants, ...(entry.phone?.variants ?? [])]
        .flatMap((v) => (v.avif ? [v.src, v.avif] : [v.src]))
        .concat(entry.full.src)

const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {}
const manifest = {}
let sharp = null
let written = 0

for (const file of walk(sourceDir).sort()) {
    const relative = path.relative(sourceDir, file).split(path.sep).join('/')
    const key = `/images/${relative}`
    const stem = relative.replace(/\.[^.]+$/, '').toLowerCase()
    const crop = PHONE_CROPS[key]
    const hasher = createHash('sha1').update(readFileSync(file)).update(String(RECIPE))
    if (crop) hasher.update(JSON.stringify(crop))
    const hash = hasher.digest('hex').slice(0, 12)

    const known = previous[key]
    const outputs = known ? outputsOf(known) : []
    if (known?.hash === hash && outputs.every((src) => existsSync(path.join(root, 'public', src)))) {
        manifest[key] = known
        continue
    }

    // Loaded only when there is work to do, so an up-to-date checkout builds without it.
    sharp ??= (await import('sharp')).default
    const meta = await sharp(file).rotate().metadata()
    const { width, height } = meta.autoOrient ?? meta
    const isPhoto = PHOTO_FORMATS.has(meta.format)
    // Photos are lossy. Diagrams and screenshots are tried both ways, because flat artwork is
    // often smaller lossless, and stays sharp when someone opens it to read the small text.
    const lossy = { quality: isPhoto ? 80 : 90, effort: 6, smartSubsample: true }
    const candidates = isPhoto
        ? [lossy]
        : [
              { ...lossy, preset: 'text' },
              { lossless: true, effort: 6 },
          ]
    // AVIF at these settings looks the same as the WebP copy beside it: checked by eye on the
    // portrait and on the small text in the diagrams, which keep full colour detail (4:4:4).
    const avif = isPhoto
        ? { quality: 50, effort: 6, chromaSubsampling: '4:2:0' }
        : { quality: 70, effort: 6, chromaSubsampling: '4:4:4' }
    const save = (src, buffer) => {
        const target = path.join(root, 'public', src)
        mkdirSync(path.dirname(target), { recursive: true })
        writeFileSync(target, buffer)
        written++
    }
    /** The original the right way up, or one region of it. */
    const source = (region) => (region ? sharp(file).rotate().extract(region) : sharp(file).rotate())
    const webpOf = async (w, options = candidates, region) => {
        const buffers = await Promise.all(options.map((o) => source(region).resize({ width: w }).webp(o).toBuffer()))
        return buffers.reduce((a, b) => (b.length < a.length ? b : a))
    }

    const widths = [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, WIDTHS.at(-1))])]
    /** Writes the picture, or a region of it, at every width and returns what the manifest says about them. */
    const copiesOf = async (name, region, extraWidths = []) => {
        const copies = []
        const all = [...new Set([...widths, ...extraWidths.filter((w) => w < width)])].sort((a, b) => a - b)
        for (const w of all) {
            copies.push({
                w,
                webp: await webpOf(w, candidates, region),
                avif: await source(region).resize({ width: w }).avif(avif).toBuffer(),
            })
        }
        // All of the widths are offered as AVIF or none are, so the browser chooses among the same
        // widths either way. Flat artwork that WebP stores losslessly can come out smaller as it is.
        const total = (format) => copies.reduce((sum, copy) => sum + copy[format].length, 0)
        const withAvif = total('avif') < total('webp')
        return copies.map((copy) => {
            const src = `/images/gen/${name}-${copy.w}.webp`
            save(src, copy.webp)
            if (!withAvif) return { w: copy.w, src }
            const avifSrc = `/images/gen/${name}-${copy.w}.avif`
            save(avifSrc, copy.avif)
            return { w: copy.w, src, avif: avifSrc }
        })
    }

    const variants = await copiesOf(stem)

    let phone
    if (crop) {
        const kept = Math.min(height, Math.round(width / crop.ratio))
        const region = { left: 0, top: Math.round((height - kept) * crop.focus), width, height: kept }
        phone = {
            width,
            height: kept,
            focus: crop.focus,
            variants: await copiesOf(`${stem}-phone`, region, crop.extraWidths),
        }
    }

    const fullWidth = Math.min(width, FULL_MAX_WIDTH)
    const fullSrc = `/images/gen/${stem}-full.webp`
    save(fullSrc, await webpOf(fullWidth, isPhoto ? [{ quality: 86, effort: 6 }] : candidates))

    manifest[key] = {
        width,
        height,
        variants,
        full: { src: fullSrc, width: fullWidth, height: Math.round((fullWidth / width) * height) },
        ...(phone ? { phone } : {}),
        background: await edgeColour(sharp, file),
        hash,
    }
    console.log(
        `images: ${key} → ${widths.join(', ')}${variants[0].avif ? ' (AVIF and WebP)' : ' (WebP only)'}, full ${fullWidth}${phone ? ', and cropped for phones' : ''}`,
    )
}

// Drop generated files whose original is gone.
const wanted = new Set(Object.values(manifest).flatMap(outputsOf))
if (existsSync(outDir)) {
    for (const file of walk(outDir)) {
        const src = '/' + path.relative(path.join(root, 'public'), file).split(path.sep).join('/')
        if (!wanted.has(src)) rmSync(file)
    }
}

const next = JSON.stringify(manifest, null, 4) + '\n'
if (!existsSync(manifestPath) || readFileSync(manifestPath, 'utf8') !== next) writeFileSync(manifestPath, next)
console.log(written ? `images: wrote ${written} files` : 'images: up to date')
