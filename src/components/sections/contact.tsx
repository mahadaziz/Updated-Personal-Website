import { PartTitle, SectionTitle, type HeadingLevel } from '@/components/heading'
import { Lamp } from '@/components/lamp'
import { Picture } from '@/components/picture'
import { contact } from '@/data'

interface ContactProps {
    /** 1 when this is the whole page, 2 when it is a section of the home page. */
    level?: 1 | 2
}

export const Contact = ({ level = 2 }: ContactProps) => {
    return (
        <section id="contact" className="page py-10 pb-20 lg:py-14 lg:pb-24">
            <SectionTitle level={level} className="pb-8">
                Let&apos;s Connect
            </SectionTitle>
            <div className="grid gap-x-12 gap-y-8 border-t border-line pt-8 md:grid-cols-[auto_minmax(0,1fr)] lg:pt-10">
                <figure className="w-48 overflow-hidden rounded-md bg-screen md:w-60">
                    <Picture
                        src="/images/profilepic.jpg"
                        alt="Portrait of Mahad Aziz"
                        sizes="(min-width: 48rem) 15rem, 12rem"
                        className="aspect-4/5 w-full object-cover object-[50%_38%]"
                    />
                    <figcaption aria-hidden className="label-strip flex rounded-none">
                        <Lamp tally="ready" />
                        <span className="truncate">Mahad Aziz</span>
                    </figcaption>
                </figure>
                <div className="flex flex-col items-start gap-6">
                    <p className="measure text-xl leading-[1.5]">
                        I&apos;m open to full-stack, front-end and AI engineering roles. If you&apos;re hiring, or just
                        want to say hi, I&apos;d love to hear from you!
                    </p>
                    <PartTitle level={(level + 1) as HeadingLevel}>Contact Information</PartTitle>
                    <ul className="flex flex-wrap gap-2">
                        {contact.map((item) => (
                            <li key={item.link}>
                                <a
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex h-12 items-center gap-2.5 rounded-md border border-line-strong px-4 text-[1.0625rem] font-semibold transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)]"
                                >
                                    <span aria-hidden className={`${item.icon} size-6`} />
                                    {item.text ?? item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                    <p className="text-[1.0625rem] font-semibold">I look forward to hearing from you!</p>
                </div>
            </div>
        </section>
    )
}
