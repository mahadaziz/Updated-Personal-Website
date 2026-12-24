/** "Rental Booking System" → "rental-booking-system" */
export const slugify = (text: string): string =>
    text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

/** The id of a project's section, shared by the wall tiles and the project list. */
export const projectAnchor = (title: string): string => `project-${slugify(title)}`
