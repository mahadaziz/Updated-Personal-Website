import { CurrentYear } from '@/components/current-year'
import { contact } from '@/data'
import { REPOSITORY_URL } from '@/data/links'

export const Footer = () => {
    const builtYear = new Date().getFullYear()

    return (
        <footer className="w-full border-t border-line">
            <div className="page flex flex-col items-start justify-between gap-4 py-6 text-[0.9375rem] text-ink-2 md:flex-row md:items-center">
                <div className="flex flex-col gap-1">
                    <p>
                        &copy; <CurrentYear built={builtYear} /> Mahad Aziz, All Rights Reserved
                    </p>
                    <p>
                        This website is open source.{' '}
                        <a
                            href={REPOSITORY_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link text-ink"
                        >
                            View on GitHub
                        </a>
                    </p>
                </div>
                <ul className="-ml-2.5 flex md:ml-0">
                    {contact.map((item) => (
                        <li key={item.link}>
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={item.label}
                                className="grid size-11 place-items-center rounded-md text-ink transition-shadow duration-150 hover:shadow-[0_0_0_2px_var(--ready)]"
                            >
                                <span aria-hidden className={`${item.icon} size-6`} />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    )
}
