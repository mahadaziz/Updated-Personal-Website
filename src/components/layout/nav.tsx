'use client'

import { Lamp } from '@/components/lamp'
import { routes } from '@/data/routes'
import { cn } from '@/lib/utils'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'

/**
 * Desktop navigation. Each page has a tally lamp and the one you are on is lit red, as the live
 * source is on a wall. The current page is also heavier and marked with aria-current.
 */
export const Nav = () => {
    const pathname = usePathname()

    return (
        <nav aria-label="Main" className="hidden items-center md:flex">
            {routes.map((route) => {
                const current = pathname === route.path

                return (
                    <NextLink
                        key={route.path}
                        href={route.path}
                        aria-current={current ? 'page' : undefined}
                        className={cn(
                            'flex h-10 items-center gap-2 px-3 text-[0.9375rem] transition-shadow duration-150 hover:shadow-[inset_0_-2px_0_var(--ready)]',
                            current ? 'font-bold text-ink' : 'font-medium text-ink-2',
                        )}
                    >
                        <Lamp tally={current ? 'live' : undefined} />
                        {route.label}
                    </NextLink>
                )
            })}
        </nav>
    )
}
