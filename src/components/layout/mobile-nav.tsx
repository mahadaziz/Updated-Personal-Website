'use client'

import { Lamp } from '@/components/lamp'
import { themeOptions, useStoredTheme } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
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

export const MobileNav = () => {
    const pathname = usePathname()
    const { theme, setTheme } = useStoredTheme()

    return (
        <div className="md:hidden">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="icon">
                        <span aria-hidden className="icon-[tabler--menu-2] size-5" />
                        <span className="sr-only">Menu</span>
                    </Button>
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
        </div>
    )
}
