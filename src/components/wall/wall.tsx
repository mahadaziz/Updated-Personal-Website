'use client'

import { Segmented } from '@/components/segmented'
import {
    layoutIds,
    layouts,
    neighbour,
    phoneLayout,
    WALL_HEIGHT,
    type Direction,
    type LayoutId,
    type Rect,
} from '@/components/wall/layouts'
import {
    useCallback,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore,
    type CSSProperties,
    type KeyboardEvent,
    type MouseEvent,
    type PointerEvent as ReactPointerEvent,
} from 'react'
import './wall.css'

export interface WallPicture {
    src: string
    srcSet: string
    /** The same copies as AVIF, which is smaller, for browsers that can read it. */
    avifSrcSet?: string
    width: number
    height: number
    /** Border colour of flat artwork, continued behind the picture when it does not fill its tile. */
    background: string | null
    /** Most the picture may be enlarged past "fits inside" when that cuts off its sides. */
    zoomX: number
    /** The same when it cuts off the top and bottom. */
    zoomY: number
    /** Which part survives a vertical crop: 0 is the top, 0.5 the middle. */
    focus: number
    /**
     * Copies with the top and bottom already cut off, for a picture too tall for a phone ever to
     * show whole. They draw exactly as the full picture would, from a smaller file: the shape is
     * their own, and `zoomY` is what is left of the cropping still allowed.
     */
    phone?: { srcSet: string; avifSrcSet?: string; width: number; height: number; zoomY: number }
    /**
     * Set on photographs. As the main picture on a phone with a screen sharper than 2x, one then
     * fetches the copy a 2x screen would, because the extra detail cannot be seen in a photograph
     * and the file is twice the size. A diagram as the main picture is left alone: its small text
     * does show the difference. (In the strip every picture is held to 2x; see sizesFor.)
     */
    photo?: boolean
}

export interface WallTile {
    id: string
    /** The label under the picture. */
    title: string
    picture: WallPicture
    /** Project tiles link to their section further down the page. */
    href?: string
    /** Lights the red tally: the project has a live demo. */
    live?: boolean
}

interface WallProps {
    /** In slot order: the portrait, then three larger tiles, then four smaller ones. */
    tiles: WallTile[]
    /** Id of the portrait tile, which carries the page heading as its caption. */
    portraitId: string
    greeting: string
    name: string
    portraitAlt: string
}

const DESKTOP = '(min-width: 48rem)'
/** Everything narrower: the one-main-picture layout, where a picture may have a copy cropped to suit. */
const PHONE = '(width < 48rem)'
const DRAG_THRESHOLD = 6

const subscribeToDesktop = (onChange: () => void) => {
    const query = window.matchMedia(DESKTOP)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
}

const ARROWS: Record<string, Direction> = {
    ArrowUp: 'up',
    ArrowDown: 'down',
    ArrowLeft: 'left',
    ArrowRight: 'right',
}

const tileVariables = (desktop: Rect, phone: Rect, slot: number) =>
    ({
        '--x': desktop.x,
        '--y': desktop.y,
        '--w': desktop.w,
        '--h': desktop.h,
        '--mx': phone.x,
        '--my': phone.y,
        '--mw': phone.w,
        // The main picture's height is worked out in CSS, from the height of the screen.
        '--mh': slot === 0 ? 0 : phone.h,
        '--strip': slot === 0 ? 0 : 1,
        '--slot': slot,
    }) as CSSProperties

/**
 * Tells the browser how wide a tile's picture is drawn, so it fetches a copy to suit.
 *
 * The phone width is worked out exactly, because a rough share of the screen came out a few pixels
 * over what the 240 and 720 copies cover, and phones fetched the next size up for nothing. The wall
 * is the screen less the page's padding (1rem a side) and its own (--wall-gap, 6px), and a picture
 * is one more gap narrower than its tile.
 *
 * With `holdTo2x`, the phone width is understated on screens of 3x and 4x by the amount that makes
 * the browser choose as a 2x screen would. That is for pictures whose extra detail cannot be seen
 * there: a photograph (WallPicture.photo), and anything in the strip, where a picture is a
 * thumbnail too small for its text to be read at any sharpness. Seven thumbnails at 3x weigh
 * three times what they do at 2x, and they share a slow connection with the main picture.
 */
const sizesFor = (desktop: Rect, phone: Rect, holdTo2x = false) => {
    const phoneWidth = `(100vw - 2rem - 6px) * ${(phone.w / 100).toFixed(4)} - 6px`
    const at2x = holdTo2x
        ? `(min-resolution: 3.5dppx) calc((${phoneWidth}) * 0.5), (min-resolution: 2.5dppx) calc((${phoneWidth}) * 0.6667), `
        : ''

    return `(min-width: 64rem) ${Math.ceil(desktop.w * 0.6)}vw, (min-width: 48rem) ${Math.ceil(desktop.w * 0.96)}vw, ${at2x}calc(${phoneWidth})`
}

const LayoutThumbnail = ({ rects }: { rects: Rect[] }) => (
    <svg aria-hidden viewBox={`0 0 100 ${WALL_HEIGHT}`} className="h-4.5 w-auto" fill="currentColor">
        {rects.map((rect, slot) => (
            <rect
                key={slot}
                x={rect.x + 2}
                y={rect.y + 2}
                width={rect.w - 4}
                height={rect.h - 4}
                rx={2}
                opacity={slot === 0 ? 1 : 0.6}
            />
        ))}
    </svg>
)

const layoutOptions = layoutIds.map((id) => ({
    value: id,
    label: layouts[id].label,
    content: <LayoutThumbnail rects={layouts[id].rects} />,
}))

/**
 * A wall of pictures that behaves like a broadcast multiviewer: one main picture, the featured
 * projects around it, a label under each and a tally light on the live ones.
 *
 * Wide screens: drag a tile onto another to swap them, or use a tile's move button (click it,
 * then another tile's; or with the keyboard, Enter to pick up, arrows to move, Enter to drop,
 * Escape to put it back). The layout switcher re-flows the same slots.
 *
 * Phones: one main picture with the rest in a strip under it. Tapping a tile in the strip
 * brings it to the main picture; tapping a project there opens it.
 */
export const Wall = ({ tiles, portraitId, greeting, name, portraitAlt }: WallProps) => {
    const initialOrder = useMemo(() => tiles.map((tile) => tile.id), [tiles])
    const [order, setOrder] = useState(initialOrder)
    const [layout, setLayout] = useState<LayoutId>('main')
    const [picked, setPicked] = useState<{ id: string; before: string[] } | null>(null)
    const [top, setTop] = useState<string | null>(null)
    const [stagger, setStagger] = useState(false)
    const [announcement, setAnnouncement] = useState('')

    // The geometry is pure CSS and identical on the server; only behaviour depends on this.
    const isDesktop = useSyncExternalStore(
        subscribeToDesktop,
        () => window.matchMedia(DESKTOP).matches,
        () => true,
    )

    const tileNodes = useRef(new Map<string, HTMLDivElement>())
    const controls = useRef<HTMLDivElement>(null)
    const dropMark = useRef<HTMLDivElement>(null)
    const suppressClick = useRef(false)
    const staggerTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

    const byId = useMemo(() => new Map(tiles.map((tile) => [tile.id, tile])), [tiles])
    const titleOf = (id: string) => (id === portraitId ? name : (byId.get(id)?.title ?? ''))

    const desktopRects = layouts[layout].rects
    const mainTile = byId.get(order[0])
    const phone = useMemo(
        () =>
            phoneLayout(
                !mainTile || mainTile.id === portraitId ? null : mainTile.picture.width / mainTile.picture.height,
            ),
        [mainTile, portraitId],
    )

    const swap = useCallback((a: string, b: string) => {
        setOrder((current) => current.map((id) => (id === a ? b : id === b ? a : id)))
        setTop(a)
    }, [])

    const changeLayout = (next: LayoutId) => {
        if (next === layout) return
        setLayout(next)
        setStagger(true)
        clearTimeout(staggerTimer.current)
        staggerTimer.current = setTimeout(() => setStagger(false), 900)
    }

    const reset = () => {
        setOrder(initialOrder)
        setPicked(null)
        setAnnouncement('Tiles back in their original places.')
        // The Reset button is about to go, so hand the keyboard to the control beside it.
        controls.current?.querySelector<HTMLElement>('[role="radio"][aria-checked="true"]')?.focus()
    }

    // ----- Phones: tap a tile in the strip to bring it to the main picture -----

    const bringToMain = (id: string) => {
        swap(id, order[0])
        setAnnouncement(`${titleOf(id)} is now the main picture.`)
    }

    const onFaceClick = (event: MouseEvent, id: string) => {
        if (suppressClick.current) {
            event.preventDefault()
            return
        }
        if (!isDesktop && order[0] !== id) {
            event.preventDefault()
            bringToMain(id)
        }
    }

    const onFaceKeyDown = (event: KeyboardEvent, id: string) => {
        // Only reachable while the tile is acting as a button, which a link does not do on Space.
        if (isDesktop || order[0] === id || (event.key !== ' ' && event.key !== 'Enter')) return
        event.preventDefault()
        bringToMain(id)
    }

    // ----- Wide screens: drag one tile onto another -----

    const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>, id: string) => {
        if (!isDesktop || event.button !== 0 || event.pointerType === 'touch') return
        if ((event.target as Element).closest('[data-wall-control]')) return

        const tile = event.currentTarget
        const pointerId = event.pointerId
        const start = { x: event.clientX, y: event.clientY }
        let dragging = false
        let target: string | null = null
        let others: { id: string; box: DOMRect }[] = []

        // The dragged tile can cover the one it is over completely, so the place it would land
        // is drawn on top of both.
        const aim = (next: string | null) => {
            if (next === target) return
            if (target) tileNodes.current.get(target)?.removeAttribute('data-target')
            const mark = dropMark.current
            if (next) {
                tileNodes.current.get(next)?.setAttribute('data-target', '')
                const rect = desktopRects[order.indexOf(next)]
                mark?.style.setProperty('--x', String(rect.x))
                mark?.style.setProperty('--y', String(rect.y))
                mark?.style.setProperty('--w', String(rect.w))
                mark?.style.setProperty('--h', String(rect.h))
                mark?.setAttribute('data-on', '')
            } else {
                mark?.removeAttribute('data-on')
            }
            target = next
        }

        const onMove = (moved: PointerEvent) => {
            if (moved.pointerId !== pointerId) return
            const dx = moved.clientX - start.x
            const dy = moved.clientY - start.y

            if (!dragging) {
                if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return
                dragging = true
                // Where the other tiles are does not change during a drag, so measure them once.
                others = [...tileNodes.current]
                    .filter(([other]) => other !== id)
                    .map(([other, node]) => ({ id: other, box: node.getBoundingClientRect() }))
                tile.setAttribute('data-dragging', '')
                try {
                    tile.setPointerCapture(pointerId)
                } catch {
                    // The pointer has already gone; the window listeners still see the drag through.
                }
                setPicked(null)
            }

            // Written straight to the element: following the pointer should not wait on a render.
            tile.style.setProperty('--dx', `${dx}px`)
            tile.style.setProperty('--dy', `${dy}px`)

            const under = others.find(
                ({ box }) =>
                    moved.clientX >= box.left &&
                    moved.clientX <= box.right &&
                    moved.clientY >= box.top &&
                    moved.clientY <= box.bottom,
            )
            aim(under?.id ?? null)
        }

        const finish = (drop: boolean) => {
            window.removeEventListener('pointermove', onMove)
            window.removeEventListener('pointerup', onUp)
            window.removeEventListener('pointercancel', onCancel)
            window.removeEventListener('keydown', onKey)
            if (!dragging) return

            // The click that follows a drag must not follow the tile's link.
            suppressClick.current = true
            setTimeout(() => {
                suppressClick.current = false
            }, 0)

            const landed = drop ? target : null
            aim(null)
            // Dropping the offset in the same frame as the new slot arrives makes one glide of it.
            tile.removeAttribute('data-dragging')
            tile.style.removeProperty('--dx')
            tile.style.removeProperty('--dy')
            if (tile.hasPointerCapture(pointerId)) tile.releasePointerCapture(pointerId)
            setTop(id)

            if (landed) {
                swap(id, landed)
                setAnnouncement(`${titleOf(id)} swapped with ${titleOf(landed)}.`)
            }
        }

        const onUp = (released: PointerEvent) => released.pointerId === pointerId && finish(true)
        const onCancel = (cancelled: PointerEvent) => cancelled.pointerId === pointerId && finish(false)
        const onKey = (pressed: globalThis.KeyboardEvent) => pressed.key === 'Escape' && finish(false)

        window.addEventListener('pointermove', onMove)
        window.addEventListener('pointerup', onUp)
        window.addEventListener('pointercancel', onCancel)
        window.addEventListener('keydown', onKey)
    }

    // ----- Wide screens: the same thing without dragging -----

    const onMoveClick = (id: string) => {
        if (picked && picked.id !== id) {
            swap(picked.id, id)
            setPicked(null)
            setAnnouncement(`${titleOf(picked.id)} swapped with ${titleOf(id)}.`)
        } else if (picked) {
            setPicked(null)
            setAnnouncement(`${titleOf(id)} dropped.`)
        } else {
            setPicked({ id, before: order })
            setTop(id)
            setAnnouncement(
                `${titleOf(id)} picked up. Arrow keys move it, Enter drops it, Escape puts it back. Or choose another tile to swap with.`,
            )
        }
    }

    const onMoveKeyDown = (event: KeyboardEvent, id: string) => {
        if (picked?.id !== id) return

        if (event.key === 'Escape') {
            event.preventDefault()
            setOrder(picked.before)
            setPicked(null)
            setAnnouncement(`${titleOf(id)} put back.`)
            return
        }

        const direction = ARROWS[event.key]
        if (!direction) return
        event.preventDefault()

        const to = neighbour(desktopRects, order.indexOf(id), direction)
        if (to === null) return
        const other = order[to]
        swap(id, other)
        setAnnouncement(`${titleOf(id)} swapped with ${titleOf(other)}.`)
    }

    const rearranged = order.some((id, slot) => id !== initialOrder[slot])

    return (
        <>
            <div className="wall-frame">
                <div
                    className="wall"
                    data-stagger={stagger ? '' : undefined}
                    onDragStart={(event) => event.preventDefault()}
                >
                    <div
                        className="wall-stage"
                        style={
                            {
                                '--d-total': WALL_HEIGHT,
                                '--m-main': phone.main,
                                '--m-strip': phone.strip,
                            } as CSSProperties
                        }
                    >
                        {tiles.map((tile) => {
                            const slot = order.indexOf(tile.id)
                            const isPortrait = tile.id === portraitId
                            // In the strip on a phone a tile is a button that brings it to the main picture.
                            const actsAsButton = !isDesktop && slot !== 0
                            const { picture } = tile
                            const sizes = sizesFor(desktopRects[slot], phone.rects[slot], picture.photo || slot !== 0)

                            const face = (
                                <>
                                    <span
                                        className="wall-picture"
                                        style={{ '--backdrop': picture.background ?? '#000' } as CSSProperties}
                                    >
                                        <picture>
                                            {picture.phone?.avifSrcSet && (
                                                <source
                                                    media={PHONE}
                                                    type="image/avif"
                                                    srcSet={picture.phone.avifSrcSet}
                                                    sizes={sizes}
                                                    width={picture.phone.width}
                                                    height={picture.phone.height}
                                                />
                                            )}
                                            {picture.phone && (
                                                <source
                                                    media={PHONE}
                                                    srcSet={picture.phone.srcSet}
                                                    sizes={sizes}
                                                    width={picture.phone.width}
                                                    height={picture.phone.height}
                                                />
                                            )}
                                            {picture.avifSrcSet && (
                                                <source type="image/avif" srcSet={picture.avifSrcSet} sizes={sizes} />
                                            )}
                                            <img
                                                src={picture.src}
                                                srcSet={picture.srcSet}
                                                sizes={sizes}
                                                width={picture.width}
                                                height={picture.height}
                                                alt={isPortrait ? portraitAlt : ''}
                                                draggable={false}
                                                decoding="async"
                                                fetchPriority={isPortrait ? 'high' : undefined}
                                                style={
                                                    {
                                                        '--ratio': picture.width / picture.height,
                                                        '--zoom-x': picture.zoomX,
                                                        '--zoom-y': picture.zoomY,
                                                        '--focus': picture.focus,
                                                        '--phone-ratio':
                                                            picture.phone && picture.phone.width / picture.phone.height,
                                                        '--phone-zoom-y': picture.phone?.zoomY,
                                                    } as CSSProperties
                                                }
                                            />
                                        </picture>
                                    </span>
                                    {isPortrait ? (
                                        <h1 className="wall-caption">
                                            <span className="wall-caption-greeting">{greeting}</span>{' '}
                                            <span className="wall-caption-name">{name}</span>
                                        </h1>
                                    ) : (
                                        <span className="wall-label">
                                            <span
                                                aria-hidden
                                                className="lamp"
                                                data-tally={tile.live ? 'live' : undefined}
                                            />
                                            <span className="wall-title">{tile.title}</span>
                                            {tile.live && <span className="sr-only">, live demo</span>}
                                        </span>
                                    )}
                                </>
                            )

                            const buttonProps = actsAsButton
                                ? ({
                                      role: 'button',
                                      'aria-label': `Show ${titleOf(tile.id)} as the main picture${tile.live ? ', live demo' : ''}`,
                                  } as const)
                                : {}

                            return (
                                <div
                                    key={tile.id}
                                    ref={(node) => {
                                        if (node) tileNodes.current.set(tile.id, node)
                                        else tileNodes.current.delete(tile.id)
                                    }}
                                    className="wall-tile"
                                    style={tileVariables(desktopRects[slot], phone.rects[slot], slot)}
                                    data-live={tile.live ? '' : undefined}
                                    data-portrait={isPortrait ? '' : undefined}
                                    data-picked={picked?.id === tile.id ? '' : undefined}
                                    data-top={top === tile.id ? '' : undefined}
                                    onPointerDown={(event) => onPointerDown(event, tile.id)}
                                >
                                    {tile.href ? (
                                        <a
                                            className="wall-face"
                                            href={tile.href}
                                            draggable={false}
                                            onClick={(event) => onFaceClick(event, tile.id)}
                                            onKeyDown={(event) => onFaceKeyDown(event, tile.id)}
                                            {...buttonProps}
                                        >
                                            {face}
                                        </a>
                                    ) : (
                                        <div
                                            className="wall-face"
                                            tabIndex={actsAsButton ? 0 : undefined}
                                            onClick={(event) => onFaceClick(event, tile.id)}
                                            onKeyDown={(event) => onFaceKeyDown(event, tile.id)}
                                            {...buttonProps}
                                        >
                                            {face}
                                        </div>
                                    )}
                                    <button
                                        type="button"
                                        className="wall-move"
                                        data-wall-control
                                        aria-label={`Move ${titleOf(tile.id)}`}
                                        aria-pressed={picked?.id === tile.id}
                                        title="Move"
                                        onClick={() => onMoveClick(tile.id)}
                                        onKeyDown={(event) => onMoveKeyDown(event, tile.id)}
                                        onBlur={(event) => {
                                            // Moving on to another tile's button is how a swap is chosen.
                                            const next = event.relatedTarget as Element | null
                                            if (picked?.id === tile.id && !next?.closest('[data-wall-control]')) {
                                                setPicked(null)
                                            }
                                        }}
                                    >
                                        <span aria-hidden className="icon-[tabler--arrows-move] size-4" />
                                    </button>
                                </div>
                            )
                        })}
                        <div ref={dropMark} aria-hidden className="wall-drop" />
                    </div>
                </div>
            </div>

            <div ref={controls} className="wall-controls">
                <span id="wall-layout" className="text-[0.875rem] type-label text-ink-2">
                    Layout
                </span>
                <Segmented
                    labelledBy="wall-layout"
                    options={layoutOptions}
                    value={layout}
                    onChange={changeLayout}
                    optionClassName="px-2"
                />
                {rearranged && (
                    <button
                        type="button"
                        onClick={reset}
                        className="h-9.5 cursor-pointer rounded-md border border-line-strong px-3 text-[0.875rem] type-label text-ink-2 transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)]"
                    >
                        Reset
                    </button>
                )}
            </div>

            <p aria-live="polite" className="sr-only">
                {announcement}
            </p>
        </>
    )
}
