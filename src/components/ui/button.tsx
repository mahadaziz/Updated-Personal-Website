import { cn } from '@/lib/utils'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import * as React from 'react'

// Hover is the "ready" colour as a frame around the control. Keyboard focus uses the same colour
// as an offset ring, set once for every element in globals.css.
const buttonVariants = cva(
    'inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md text-[0.9375rem] font-semibold whitespace-nowrap transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)] disabled:pointer-events-none disabled:opacity-50',
    {
        variants: {
            variant: {
                default: 'bg-ink text-room',
                destructive: 'bg-destructive text-room',
                outline: 'border border-line-strong text-ink',
                secondary: 'border border-line bg-raised text-ink',
                ghost: 'text-ink',
                link: 'text-link text-ink hover:shadow-none',
            },
            size: {
                default: 'h-11 px-5',
                sm: 'h-9 px-3 text-sm',
                lg: 'h-12 px-6',
                icon: 'size-10',
            },
        },
        defaultVariants: {
            variant: 'default',
            size: 'default',
        },
    },
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : 'button'
        return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
