import { cn } from '@/lib/utils'
import { createElement, type HTMLAttributes } from 'react'

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
    level: HeadingLevel
}

/** A heading whose level is decided by where the section is used, not by how it looks. */
export const Heading = ({ level, ...props }: HeadingProps) => createElement(`h${level}`, props)

/** The title of a section: wide, heavy, set on the room. */
export const SectionTitle = ({ level, className, ...props }: HeadingProps) => (
    <Heading
        level={level}
        className={cn('text-[clamp(1.75rem,1.1rem+2.4vw,2.75rem)] type-wide', className)}
        {...props}
    />
)

/** The title of a part of a section: a little wide, a step down from the section title. */
export const PartTitle = ({ level, className, ...props }: HeadingProps) => (
    <Heading
        level={level}
        className={cn('text-lg leading-tight font-bold [font-stretch:112%]', className)}
        {...props}
    />
)
