'use client'

import { Lamp } from '@/components/lamp'
import { themeOptions, useStoredTheme } from '@/components/theme-toggle'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { REPOSITORY_URL } from '@/data/links'
import { routes } from '@/data/routes'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, type ReactElement } from 'react'

export interface MobileMenuProps {
    /** The menu button, which becomes the thing that opens the menu. */
    children: ReactElement
    /** The button was pressed before the menu had arrived, so open at once. */
    defaultOpen: boolean
    /** The keyboard was on the button when the menu replaced it, so put it on the new one. */
    refocus: boolean
}

/**
 * The menu behind the button in the header on small screens: the pages, the theme, and the
 * repository. It is fetched by mobile-nav.tsx after the page is up, because the menu machinery
 * is a large share of the site's script and nobody needs it in the first second.
 */
export const MobileMenu = ({ children, defaultOpen, refocus }: MobileMenuProps) => {
    const pathname = usePathname()
    const { theme, setTheme } = useStoredTheme()
    const trigger = useRef<HTMLButtonElement>(null)

    // An open menu takes the keyboard itself.
    useEffect(() => {
        if (refocus && !defaultOpen) trigger.current?.focus()
    }, [refocus, defaultOpen])

    return (
        <DropdownMenu defaultOpen={defaultOpen}>
            <DropdownMenuTrigger ref={trigger} asChild>
                {children}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
                {routes.map((route) => {
                    const current = pathname === route.path

                    return (
                        <DropdownMenuItem key={route.path} asChild>
                            <NextLink
                                href={route.path}
                                aria-current={current ? 'page' : undefined}
                                className={current ? 'font-bold' : undefined}
                            >
                                <Lamp tally={current ? 'live' : undefined} />
                                {route.label}
                            </NextLink>
                        </DropdownMenuItem>
                    )
                })}
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Theme</DropdownMenuLabel>
                <DropdownMenuRadioGroup value={theme} onValueChange={setTheme}>
                    {themeOptions.map((option) => (
                        <DropdownMenuRadioItem
                            key={option.value}
                            value={option.value}
                            // Keep the menu open so the change can be seen and undone.
                            onSelect={(event) => event.preventDefault()}
                        >
                            {option.content}
                            {option.label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                    <a href={REPOSITORY_URL} target="_blank" rel="noopener noreferrer">
                        <span aria-hidden className="icon-[tabler--brand-github] size-4.5" />
                        View on GitHub
                    </a>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
