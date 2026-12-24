'use client'

import { useEffect, useRef, type ReactNode } from 'react'

interface DisclosureProps {
    /** Id of the section this belongs to. Arriving at that anchor opens it. */
    anchor: string
    label: string
    /** Says what the label is about for assistive tech, e.g. the project title. */
    about: string
    children: ReactNode
}

/**
 * The rest of a description, folded away until asked for. It is a native <details>, so it works
 * without JavaScript; the script only opens it when a visitor arrives from a tile on the wall.
 */
export const Disclosure = ({ anchor, label, about, children }: DisclosureProps) => {
    const details = useRef<HTMLDetailsElement>(null)

    useEffect(() => {
        const openIfTargeted = () => {
            if (window.location.hash === `#${anchor}` && details.current) details.current.open = true
        }
        openIfTargeted()
        window.addEventListener('hashchange', openIfTargeted)
        return () => window.removeEventListener('hashchange', openIfTargeted)
    }, [anchor])

    return (
        <details ref={details} className="group">
            <summary className="inline-flex h-9 cursor-pointer list-none items-center gap-1.5 rounded-md border border-line-strong px-3 text-[0.875rem] type-label transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)] [&::-webkit-details-marker]:hidden">
                {label}
                <span className="sr-only">: {about}</span>
                <span
                    aria-hidden
                    className="icon-[tabler--chevron-down] size-4 transition-transform duration-200 group-open:rotate-180"
                />
            </summary>
            <div className="pt-4">{children}</div>
        </details>
    )
}
