/**
 * The wall's geometry.
 *
 * Every rectangle is in units of 1% of the wall's width, vertical measurements included, so a
 * layout is plain numbers that CSS can place with container units. Nothing here measures the
 * DOM: the server renders the wall already laid out, the layout switcher draws its thumbnails
 * from the same numbers, and keyboard moves find a tile's neighbour by arithmetic.
 *
 * Slots are numbered the same way in every layout: slot 0 is the main picture, 1 to 3 are the
 * larger tiles and 4 to 7 the smaller ones. A tile keeps its slot when the layout changes.
 */

export interface Rect {
    x: number
    y: number
    w: number
    h: number
}

export type LayoutId = 'main' | 'pair' | 'grid'
export type Direction = 'up' | 'down' | 'left' | 'right'

/** Width over height of the wall on tablets and desktops. */
export const WALL_RATIO = 1.45
export const WALL_HEIGHT = 100 / WALL_RATIO

/** The portrait is 9:16, so a full-height slot this wide shows it without cropping. */
const PORTRAIT_WIDTH = (WALL_HEIGHT * 9) / 16

const cells = (x: number, y: number, w: number, h: number, columns: number, rows: number): Rect[] =>
    Array.from({ length: columns * rows }, (_, index) => ({
        x: x + (w / columns) * (index % columns),
        y: y + (h / rows) * Math.floor(index / columns),
        w: w / columns,
        h: h / rows,
    }))

const portrait: Rect = { x: 0, y: 0, w: PORTRAIT_WIDTH, h: WALL_HEIGHT }
const beside = 100 - PORTRAIT_WIDTH

/** Portrait, then a column of three larger tiles and a column of four smaller ones. */
const main = (): Rect[] => {
    const larger = beside * 0.572
    return [
        portrait,
        ...cells(PORTRAIT_WIDTH, 0, larger, WALL_HEIGHT, 1, 3),
        ...cells(PORTRAIT_WIDTH + larger, 0, beside - larger, WALL_HEIGHT, 1, 4),
    ]
}

/** Portrait beside one large picture, with the other six in two rows under it. */
const pair = (): Rect[] => {
    const large = WALL_HEIGHT * 0.6
    return [
        portrait,
        { x: PORTRAIT_WIDTH, y: 0, w: beside, h: large },
        ...cells(PORTRAIT_WIDTH, large, beside, WALL_HEIGHT - large, 3, 2),
    ]
}

/** Three by three, every project the same size, with the portrait two cells tall. */
const grid = (): Rect[] => {
    const all = cells(0, 0, 100, WALL_HEIGHT, 3, 3)
    const tall = { ...all[0], h: all[0].h * 2 }
    return [tall, all[1], all[2], all[4], all[5], all[6], all[7], all[8]]
}

export const layouts: Record<LayoutId, { label: string; rects: Rect[] }> = {
    main: { label: 'Main', rects: main() },
    pair: { label: 'Pair', rects: pair() },
    grid: { label: 'Grid', rects: grid() },
}

export const layoutIds = Object.keys(layouts) as LayoutId[]

/** Height of a label strip on a phone, in wall units. */
const PHONE_LABEL = 7.5
const PHONE_PORTRAIT_HEIGHT = 125
const PHONE_ROWS = [30.5, 25.5]

export interface PhoneLayout {
    /** Slot 0 is the main picture; the others are measured from the top of the strip. */
    rects: Rect[]
    /** Most height the main picture takes. CSS shortens it on a short screen. */
    main: number
    /** Height of the strip under it. */
    strip: number
}

/**
 * Phones get one main picture with the other seven in a strip of two rows under it. The main
 * picture is as tall as its occupant needs (the 4:5 portrait is the tallest it gets), so a wide
 * diagram is not left floating in a tall frame; the strip rides up and down with it.
 */
export const phoneLayout = (mainRatio: number | null): PhoneLayout => {
    const main =
        mainRatio === null
            ? PHONE_PORTRAIT_HEIGHT
            : Math.min(PHONE_PORTRAIT_HEIGHT, 100 / Math.max(mainRatio, 0.8) + PHONE_LABEL)
    const [first, second] = PHONE_ROWS

    return {
        rects: [
            { x: 0, y: 0, w: 100, h: main },
            ...cells(0, 0, 100, first, 3, 1),
            ...cells(0, first, 100, second, 4, 1),
        ],
        main,
        strip: first + second,
    }
}

const gap = (aStart: number, aSize: number, bStart: number, bSize: number): number =>
    Math.max(0, bStart - (aStart + aSize), aStart - (bStart + bSize))

/**
 * The slot you reach by moving one step in a direction: the nearest slot that lies that way,
 * preferring one that lines up with the starting slot over one that is merely close.
 */
export const neighbour = (rects: Rect[], from: number, direction: Direction): number | null => {
    const origin = rects[from]
    const horizontal = direction === 'left' || direction === 'right'
    const forward = direction === 'right' || direction === 'down'
    const centre = (rect: Rect) => (horizontal ? rect.x + rect.w / 2 : rect.y + rect.h / 2)

    let best: number | null = null
    let bestScore = Infinity

    rects.forEach((rect, index) => {
        if (index === from) return
        const ahead = forward ? centre(rect) - centre(origin) : centre(origin) - centre(rect)
        if (ahead <= 0.01) return

        const along = horizontal ? gap(origin.x, origin.w, rect.x, rect.w) : gap(origin.y, origin.h, rect.y, rect.h)
        const across = horizontal ? gap(origin.y, origin.h, rect.y, rect.h) : gap(origin.x, origin.w, rect.x, rect.w)
        // Among slots that line up, the one whose centre is nearest across the way wins ties.
        const offset = horizontal
            ? Math.abs(rect.y + rect.h / 2 - (origin.y + origin.h / 2))
            : Math.abs(rect.x + rect.w / 2 - (origin.x + origin.w / 2))
        const score = along + across * 4 + offset * 0.01

        if (score < bestScore) {
            bestScore = score
            best = index
        }
    })

    return best
}
