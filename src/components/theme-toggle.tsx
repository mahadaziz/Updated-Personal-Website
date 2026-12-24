'use client'

import { Segmented, type SegmentedOption } from '@/components/segmented'
import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'

export const themeOptions: SegmentedOption<'light' | 'dark' | 'system'>[] = [
    { value: 'light', label: 'Light', content: <span aria-hidden className="icon-[tabler--sun] size-4.5" /> },
    { value: 'dark', label: 'Dark', content: <span aria-hidden className="icon-[tabler--moon] size-4.5" /> },
    {
        value: 'system',
        label: 'System',
        content: <span aria-hidden className="icon-[tabler--device-desktop] size-4.5" />,
    },
]

const subscribe = () => () => {}

/** The stored choice lives in the browser, so the server renders the control with nothing chosen. */
export const useStoredTheme = () => {
    const { theme, setTheme } = useTheme()
    const hydrated = useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    )
    return { theme: hydrated ? (theme as 'light' | 'dark' | 'system' | undefined) : undefined, setTheme }
}

/** Room lights: on, down, or following the visitor's system. */
export const ThemeToggle = ({ className }: { className?: string }) => {
    const { theme, setTheme } = useStoredTheme()

    return <Segmented label="Theme" options={themeOptions} value={theme} onChange={setTheme} className={className} />
}
