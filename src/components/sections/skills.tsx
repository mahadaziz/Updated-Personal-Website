import { Heading, type HeadingLevel } from '@/components/heading'
import { skills } from '@/data'

/**
 * Every skill group at once, each a panel on the same six-pixel grid as the wall, with its name
 * as the label and every skill written out.
 */
export const Skills = ({ level }: { level: HeadingLevel }) => (
    <ul className="grid gap-1.5 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((group) => (
            <li key={group.title} className="flex flex-col gap-3 rounded-md bg-surface p-4">
                <Heading level={level} className="label-strip self-start">
                    {group.title}
                </Heading>
                <p className="text-[0.9375rem] leading-normal text-ink-2">{group.description}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                        <li
                            key={item}
                            className="rounded-sm border border-line bg-raised px-2 py-1 text-[0.9375rem] leading-tight"
                        >
                            {item}
                        </li>
                    ))}
                </ul>
            </li>
        ))}
    </ul>
)
