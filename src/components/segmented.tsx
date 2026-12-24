'use client'

import { cn } from '@/lib/utils'
import { useRef, type KeyboardEvent, type ReactNode } from 'react'

export interface SegmentedOption<T extends string> {
    value: T
    /** Read by assistive tech and shown as a tooltip; the visible content can be a picture. */
    label: string
    content: ReactNode
}

interface SegmentedProps<T extends string> {
    /** Names the group, either directly or by pointing at a visible label. */
    label?: string
    labelledBy?: string
    options: SegmentedOption<T>[]
    /** Undefined while the current value is not known yet (before hydration). */
    value: T | undefined
    onChange: (value: T) => void
    className?: string
    optionClassName?: string
}

/**
 * A row of mutually exclusive buttons: one tab stop, arrow keys to move between options, as the
 * ARIA radio group pattern describes. The chosen option is inverted, not just recoloured.
 */
export const Segmented = <T extends string>({
    label,
    labelledBy,
    options,
    value,
    onChange,
    className,
    optionClassName,
}: SegmentedProps<T>) => {
    const buttons = useRef<(HTMLButtonElement | null)[]>([])
    const selected = options.findIndex((option) => option.value === value)

    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
        if (!step) return
        event.preventDefault()
        const next = (index + step + options.length) % options.length
        onChange(options[next].value)
        buttons.current[next]?.focus()
    }

    return (
        <div
            role="radiogroup"
            aria-label={label}
            aria-labelledby={labelledBy}
            className={cn('inline-flex gap-0.5 rounded-md border border-line-strong p-0.5', className)}
        >
            {options.map((option, index) => (
                <button
                    key={option.value}
                    ref={(node) => {
                        buttons.current[index] = node
                    }}
                    type="button"
                    role="radio"
                    aria-checked={index === selected}
                    aria-label={option.label}
                    title={option.label}
                    tabIndex={index === Math.max(selected, 0) ? 0 : -1}
                    onClick={() => onChange(option.value)}
                    onKeyDown={(event) => onKeyDown(event, index)}
                    className={cn(
                        'grid h-8 min-w-8 cursor-pointer place-items-center rounded-sm text-ink-2 transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)] aria-checked:bg-ink aria-checked:text-room',
                        optionClassName,
                    )}
                >
                    {option.content}
                </button>
            ))}
        </div>
    )
}
