'use client'

import { useSyncExternalStore } from 'react'

/** The year never changes while a page is open, so there is nothing to listen for. */
const subscribe = () => () => {}

const thisYear = () => new Date().getFullYear()

interface CurrentYearProps {
    /** The year the site was built, which is what the exported HTML contains. */
    built: number
}

/**
 * The current year, read in the visitor's browser.
 *
 * The site is exported as static HTML, so a year worked out on the server is fixed at build time and
 * goes stale every January until the next deploy. This starts from the built year, so the HTML and the
 * first render agree, then switches to the real one.
 */
export const CurrentYear = ({ built }: CurrentYearProps) => useSyncExternalStore(subscribe, thisYear, () => built)
