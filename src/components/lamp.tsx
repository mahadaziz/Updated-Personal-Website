import { cn } from '@/lib/utils'

export type Tally = 'live' | 'ready'

interface LampProps {
    /** Lit red for live, lit green for ready, a hollow ring when unset. */
    tally?: Tally
    pulse?: boolean
    className?: string
}

/**
 * A tally lamp. It is decoration for sighted readers only: whatever it signals is always also
 * said in text or carried by an ARIA state on the element it sits in.
 */
export const Lamp = ({ tally, pulse, className }: LampProps) => (
    <span aria-hidden className={cn('lamp', className)} data-tally={tally} data-pulse={pulse ? '' : undefined} />
)
