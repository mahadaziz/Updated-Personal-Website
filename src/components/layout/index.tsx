import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { cn } from '@/lib/utils'
import { ReactNode } from 'react'

interface LayoutProps {
    children: ReactNode
    className?: string
}

export const Layout = ({ children, className }: LayoutProps) => {
    return (
        <div className="flex min-h-svh flex-col">
            <a
                href="#main"
                className="label-strip fixed top-2 left-2 z-50 -translate-y-16 px-4 py-3 text-base focus-visible:translate-y-0"
            >
                Skip to content
            </a>
            <Header />
            <main id="main" tabIndex={-1} className={cn('flex-1 outline-hidden', className)}>
                {children}
            </main>
            <Footer />
        </div>
    )
}
