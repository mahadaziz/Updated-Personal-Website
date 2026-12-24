// Static export cannot resize images at request time, so this script does it ahead of time.
//
// Originals live in assets/images (never deployed). For each one it writes WebP copies at a few
// widths plus a full-size copy to public/images/gen, and records them in
// src/data/images.generated.json, which <Picture> reads to build srcset.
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
const RECIPE = 4
const WIDTHS = [240, 480, 720, 1080, 1600]
const FULL_MAX_WIDTH = 2400
const PHOTO_FORMATS = new Set(['jpeg', 'jpg'])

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

const previous = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {}
const manifest = {}
let sharp = null
let written = 0

for (const file of walk(sourceDir).sort()) {
    const relative = path.relative(sourceDir, file).split(path.sep).join('/')
    const key = `/images/${relative}`
    const stem = relative.replace(/\.[^.]+$/, '').toLowerCase()
    const hash = createHash('sha1').update(readFileSync(file)).update(String(RECIPE)).digest('hex').slice(0, 12)

    const known = previous[key]
    const outputs = known ? [...known.variants.map((v) => v.src), known.full.src] : []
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
    const write = async (w, src, options = candidates) => {
        const target = path.join(root, 'public', src)
        mkdirSync(path.dirname(target), { recursive: true })
        const buffers = await Promise.all(
            options.map((o) => sharp(file).rotate().resize({ width: w }).webp(o).toBuffer()),
        )
        writeFileSync(
            target,
            buffers.reduce((a, b) => (b.length < a.length ? b : a)),
        )
        written++
    }

    const widths = [...new Set([...WIDTHS.filter((w) => w < width), Math.min(width, WIDTHS.at(-1))])]
    const variants = []
    for (const w of widths) {
        const src = `/images/gen/${stem}-${w}.webp`
        await write(w, src)
        variants.push({ w, src })
    }

    const fullWidth = Math.min(width, FULL_MAX_WIDTH)
    const fullSrc = `/images/gen/${stem}-full.webp`
    await write(fullWidth, fullSrc, isPhoto ? [{ quality: 86, effort: 6 }] : candidates)

    manifest[key] = {
        width,
        height,
        variants,
        full: { src: fullSrc, width: fullWidth, height: Math.round((fullWidth / width) * height) },
        background: await edgeColour(sharp, file),
        hash,
    }
    console.log(`images: ${key} → ${widths.join(', ')}, full ${fullWidth}`)
}

// Drop generated files whose original is gone.
const wanted = new Set(Object.values(manifest).flatMap((m) => [...m.variants.map((v) => v.src), m.full.src]))
if (existsSync(outDir)) {
    for (const file of walk(outDir)) {
        const src = '/' + path.relative(path.join(root, 'public'), file).split(path.sep).join('/')
        if (!wanted.has(src)) rmSync(file)
    }
}

const next = JSON.stringify(manifest, null, 4) + '\n'
if (!existsSync(manifestPath) || readFileSync(manifestPath, 'utf8') !== next) writeFileSync(manifestPath, next)
console.log(written ? `images: wrote ${written} files` : 'images: up to date')
