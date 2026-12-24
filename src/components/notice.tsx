import { Lamp } from '@/components/lamp'
import { Button } from '@/components/ui/button'
import NextLink from 'next/link'
import type { ReactNode } from 'react'

interface NoticeProps {
    title: string
    children: ReactNode
}

/**
 * A page with nothing to show yet, or nothing at this address: one tile from the wall with no
 * picture on it, the heading as its label, and the way back.
 */
export const Notice = ({ title, children }: NoticeProps) => (
    <section className="page flex flex-col items-center py-12 text-center md:py-20">
        <div className="w-full max-w-xl overflow-hidden rounded-md bg-screen">
            <div aria-hidden className="aspect-video border border-b-0 border-screen-line" />
            <h1 className="label-strip flex min-h-11 rounded-none px-4 text-left text-[1.125rem] sm:text-[1.25rem]">
                <Lamp />
                {title}
            </h1>
        </div>
        <p className="measure pt-8 text-[1.0625rem] leading-[1.6] text-ink-2">{children}</p>
        <Button asChild size="lg" className="mt-8">
            <NextLink href="/">Back to home</NextLink>
        </Button>
    </section>
)
