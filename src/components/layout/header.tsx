import { MobileNav } from '@/components/layout/mobile-nav'
import { Nav } from '@/components/layout/nav'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { REPOSITORY_URL } from '@/data/links'
import NextLink from 'next/link'

export const Header = () => {
    return (
        <header className="sticky top-0 z-40 h-(--header-height) w-full border-b border-line bg-room/90 backdrop-blur-md">
            <div className="page flex h-full items-center justify-between gap-4">
                <NextLink href="/" className="text-[1.0625rem] type-wide">
                    Mahad Aziz
                </NextLink>
                <div className="flex items-center gap-2">
                    <Nav />
                    <span aria-hidden className="mx-2 hidden h-6 w-px bg-line md:block" />
                    <ThemeToggle className="hidden md:inline-flex" />
                    <Button asChild variant="ghost" size="icon" className="hidden md:inline-flex">
                        <a
                            href={REPOSITORY_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub repository"
                        >
                            <span aria-hidden className="icon-[tabler--brand-github] size-5" />
                        </a>
                    </Button>
                    <MobileNav />
                </div>
            </div>
        </header>
    )
}
