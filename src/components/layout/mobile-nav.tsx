'use client'

import type { MobileMenuProps } from '@/components/layout/mobile-menu'
import { Button } from '@/components/ui/button'
import { useCallback, useEffect, useRef, useState, type ComponentType } from 'react'

/** The menu button is only shown below this width (Tailwind's md), so wider screens never fetch the menu. */
const WIDE = '(min-width: 48rem)'

const face = (
    <>
        <span aria-hidden className="icon-[tabler--menu-2] size-5" />
        <span className="sr-only">Menu</span>
    </>
)

/**
 * The menu button in the header on small screens.
 *
 * The button is in the page from the start. What it opens is fetched once the page is up, so the
 * menu's script does not compete with the first picture for a slow connection. A press that
 * lands before the menu has arrived is remembered, and the menu opens as soon as it does.
 */
export const MobileNav = () => {
    const [loaded, setLoaded] = useState<{ Menu: ComponentType<MobileMenuProps>; refocus: boolean } | null>(null)
    const [pressed, setPressed] = useState(false)
    const button = useRef<HTMLButtonElement>(null)

    const fetchMenu = useCallback(() => {
        import('@/components/layout/mobile-menu')
            .then(({ MobileMenu }) => {
                // The menu brings its own copy of the button, so note whether the keyboard is on this one.
                const refocus = document.activeElement === button.current
                setLoaded((current) => current ?? { Menu: MobileMenu, refocus })
            })
            // Offline, say. The next press of the button tries again.
            .catch(() => {})
    }, [])

    useEffect(() => {
        const wide = window.matchMedia(WIDE)
        const fetchIfShown = () => {
            if (wide.matches) return
            wide.removeEventListener('change', fetchIfShown)
            fetchMenu()
        }

        fetchIfShown()
        wide.addEventListener('change', fetchIfShown)
        return () => wide.removeEventListener('change', fetchIfShown)
    }, [fetchMenu])

    return (
        <div className="md:hidden">
            {loaded ? (
                <loaded.Menu defaultOpen={pressed} refocus={loaded.refocus}>
                    <Button variant="outline" size="icon">
                        {face}
                    </Button>
                </loaded.Menu>
            ) : (
                <Button
                    ref={button}
                    type="button"
                    variant="outline"
                    size="icon"
                    aria-haspopup="menu"
                    aria-expanded={false}
                    onClick={() => {
                        setPressed(true)
                        fetchMenu()
                    }}
                >
                    {face}
                </Button>
            )}
        </div>
    )
}
