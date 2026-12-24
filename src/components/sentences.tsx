import { splitSentences } from '@/lib/sentences'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

const leadClasses = 'measure text-[1.0625rem] leading-[1.55] font-medium text-ink'

interface SentenceListProps {
    sentences: string[]
    className?: string
}

/** The sentences after the first, one to a line so they can be skimmed. */
export const SentenceList = ({ sentences, className }: SentenceListProps) => (
    <ul className={cn('flex measure flex-col gap-2.5 text-[0.9688rem] leading-[1.55] text-ink-2', className)}>
        {sentences.map((sentence) => (
            <li key={sentence} className="relative pl-5">
                <span aria-hidden className="absolute top-[0.62em] left-0 size-1.5 bg-line-strong" />
                {sentence}
            </li>
        ))}
    </ul>
)

interface SentencesProps {
    /** A description written as one paragraph. */
    text: string
    className?: string
    /** Wraps everything after the first sentence, for example in a disclosure. */
    rest?: (list: ReactNode) => ReactNode
}

/**
 * Lays a one-paragraph description out for skimming: the first sentence stands on its own and
 * the others follow as a list. The words are untouched.
 */
export const Sentences = ({ text, className, rest = (list) => list }: SentencesProps) => {
    const [lead, ...others] = splitSentences(text)

    return (
        <div className={cn('flex flex-col gap-3.5', className)}>
            <p className={leadClasses}>{lead}</p>
            {others.length > 0 && rest(<SentenceList sentences={others} />)}
        </div>
    )
}
