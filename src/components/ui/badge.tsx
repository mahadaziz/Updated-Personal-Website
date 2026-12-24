import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

const badgeVariants = cva(
    'inline-flex items-center rounded-sm border px-2 py-0.5 text-[0.8125rem] type-meta whitespace-nowrap',
    {
        variants: {
            variant: {
                default: 'border-transparent bg-ink text-room',
                secondary: 'border-line bg-raised text-ink',
                destructive: 'border-transparent bg-destructive text-room',
                outline: 'border-line-strong text-ink-2',
            },
        },
        defaultVariants: {
            variant: 'default',
        },
    },
)

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
    return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
