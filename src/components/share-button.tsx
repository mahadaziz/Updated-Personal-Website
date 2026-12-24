'use client'

import { Button } from '@/components/ui/button'

export interface ShareButtonProps {
    title: string
    text: string
    url: string
}

/**
 * Opens the device's share sheet where there is one and copies the link otherwise.
 * Part of the blog, which is hidden until it has a post.
 */
export const ShareButton = ({ title, text, url }: ShareButtonProps) => {
    const share = async () => {
        if (navigator.share) {
            // Closing the share sheet rejects the promise; that is not an error worth reporting.
            await navigator.share({ title, text, url }).catch(() => undefined)
        } else {
            await navigator.clipboard.writeText(url)
        }
    }

    return (
        <Button variant="secondary" onClick={share}>
            Share
            <span aria-hidden className="icon-[tabler--link] size-5" />
        </Button>
    )
}
