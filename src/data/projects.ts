/* 
title: 'Project Title' - The title of the project.
description: 'Project description.' - The description of the project.
image: '/images/projects/project-image.webp' - The path to the project image.
status: {
    text: 'Status' - The status of the project. (e.g. View Source, Coming Soon, Private Repository)
    link: 'Link' - The link to the project status. (e.g. GitHub Repository, Website)
    icon: 'icon-class' - The icon for the status. https://icon-sets.iconify.design/tabler/?query=mail&prefixes=tabler
}
note: 'Note' - A note for the project. (e.g. In development, Coming Soon)
isFeatured: true - Show the project in the featured section.
isFullWidth: true - Make the project image full width.
*/

export const projects = [
    {
        title: 'Collabspace',
        description:
            'Real-time collaborative document editor built with Next.js 15, React 19, Tiptap v3, and Yjs CRDT in TypeScript strict mode, gated by a custom Node.js WebSocket sync server using NextAuth v5 JWTs and per-document ACLs. Persists Yjs state to Postgres on a 10s idle debounce to decouple DB writes from keystroke rate, and ships live cursors and presence via Yjs awareness and Tiptap CollaborationCaret with deterministic userId-to-HSL coloring and multi-tab dedup. Infrastructure provisioned with Terraform (VPC, ECR, EC2/SSM, IAM, Route53) and deployed through a 3-stage GitHub Actions pipeline using OIDC for keyless deploys, shipping 2 containers behind a Caddy TLS/WebSocket proxy.',
        image: '/images/projects/personal-website.PNG',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Collabspace',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
        isFullWidth: true,
    },
    {
        title: 'Rental Booking System',
        description:
            'Spring Boot 4.1 and Java 25 booking API that solves two different concurrency problems with two different mechanisms: double-booking a single unit is blocked by a Postgres GiST exclusion constraint over a generated tstzrange, letting the database arbitrate instead of a race-prone read-then-insert check, while overselling a shared pool uses JPA @Version optimistic locking with bounded retry. Half-open [start, end) ranges keep back-to-back bookings legal, deadlocked inserts retry with jittered backoff, and RFC 7807 responses separate a settled 409 conflict from unresolved 503 contention. Flyway owns the schema with Hibernate limited to validation, and latch-gated 16- and 20-thread race tests run against real Postgres 17 through Testcontainers, since H2 cannot enforce the constraint the design rests on. Shipped as a two-stage container to Fly.io on Neon Postgres behind HTTP Basic, with GitHub Actions running the suite on every push.',
        image: '/images/projects/rental-booking-system.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Rental-Booking-System',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
    },
    {
        title: 'Journey AI',
        description:
            'Full-stack AI writing assistant built with Next.js, Flask, and MongoDB, iterating on UX through user testing. Integrated Falcon-7B via the Hugging Face Inference API for context-aware suggestions, tuning prompts through systematic evaluation. Built dynamic D3.js visualizations to transform user-uploaded datasets into interactive graphs, and implemented NextAuth.js with OAuth providers for secure session management.',
        image: '/images/projects/JourneyAI.PNG',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/JourneyAI',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
    },
    {
        title: 'Personal Website',
        description: 'My personal website built with Next.js, TypeScript, shadcn/ui, and Tailwind CSS.',
        image: '/images/projects/personal-website.PNG',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Updated-Personal-Website',
            icon: 'icon-[tabler--arrow-right]',
        },
        note: 'In development',
        isFeatured: true,
    },
    {
        title: '2048',
        description:
            'Used a Model View Controller design pattern in Java to create a text-based version of the modile game 2048.',
        image: '/images/projects/2048-game-copy.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/2048',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
    },

    {
        title: 'OpenGL Computer Graphic Projects',
        description:
            'Created various computer graphic projects using OpenGL and glad to simulate orbit of planets around the sun in our solar system and the lighting effects of a disco ball.',
        image: '/images/projects/solar-system.jfif',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/OpenGL-Projects',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
    },
    {
        title: 'Operating System C Projects',
        description:
            'Created various C program related to working with operatins systems such as making an implementation of various disk scheduling algorithms. It reads disk access requests from a binary file (request.bin) and schedules them using different algorithms to determine the total head movement required to service all requests.',
        image: '/images/projects/operating-system.webp',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/C-Projects',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
    },
    {
        title: 'Cinema Database',
        description:
            'Created a cinema database in C# that is used for running a cinema. Involves buying tickets for various movies that are playing in a movie theater.',
        image: '/images/projects/cinema.jpg',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/CinemaDatabase',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
    },
    {
        title: '2D Motion Simulator',
        description:
            'Created a simulation of a shape that is moving through 2D space. Displays a graph for distance, velocity, and accelaration. The created simulations are similar to the ones used for video game physics and animations.',
        image: '/images/projects/projectile-motion-copy.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/2D-Motion-Simulator',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: true,
    },
    {
        title: 'Insurance Database',
        description:
            'Created an insurance database in Java that is used for managing car and home insurances. Involves contracts, plans, and management for multiple people.',
        image: '/images/projects/insurance-data.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Insurance-Database',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: false,
    },
    {
        title: 'Course Database',
        description:
            'Created a course database in Java that is used for course enrollment. Involves multiple courses and allows enrollment for multiple people.',
        image: '/images/projects/course-data.jpg',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Course-Database',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: false,
    },
    {
        title: 'Python Algorithms',
        description:
            'Created multiple software sorting, searching and tree algorithms such as quicksort, BFS, DFS, Red-Black Trees and then ran numerous tests to measure their runtimes. Added optimizations to the sorting algorithms to improve their performances. Then created modified functions such as printing a path from one node to every other node, or printing the path between two nodes. For the tree algorithms, created other algorithms that check if a graph has cycles or if it is connected.',
        image: '/images/projects/algorithm.webp',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Python-Algorithms',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: false,
    },
    {
        title: 'Text Adventure Game',
        description:
            'Created a text-based adventure game in Java where the user gets to play through three games. The three games are a typing test, maze, and a mini game similar to battleship.',
        image: '/images/projects/text-adventure-game.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Text-Adventure-Game',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: false,
    },
    {
        title: 'Social Media Clone',
        description:
            'Created a social media clone with full functional features similar to other social media like Facebook. Created and fully developed both the front end HTML, JavaScript, and CSS, as well as the backend database created using Django.',
        image: '/images/projects/social-media.webp',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/CS1XA3/tree/master/Project03',
            icon: 'icon-[tabler--arrow-right]',
        },
        isFeatured: false,
    },
]
