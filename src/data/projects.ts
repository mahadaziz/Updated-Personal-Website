/*
title: 'Project Title' - The title of the project.
description: 'Project description.' - One paragraph. The site splits it into sentences and shows the first
    one most prominently, so lead with the sentence that says what the project is.
image: '/images/projects/project-image.png' - The picture. Put the original at assets/images/projects/ (not in
    public/); the build makes the resized copies. Any shape works, and it is shown uncropped.
status: {
    text: 'Status' - The status of the project. (e.g. View Source, Coming Soon, Private Repository)
    link: 'Link' - The link to the project status. (e.g. GitHub Repository, Website)
}
demo: 'https://example.com' - Optional link to a live demo. Lights the project's red tally.
note: 'Note' - A note for the project. (e.g. In development, Coming Soon)
isFeatured: true - Show the project in the featured section. The wall on the home page has room for seven
    of them: the isFullWidth ones first, then the rest in the order they are listed here.
isFullWidth: true - Give the project one of the larger tiles on the wall.
*/

export interface Project {
    title: string
    description: string
    image: string
    status: {
        text: string
        link?: string
    }
    demo?: string
    note?: string
    isFeatured?: boolean
    isFullWidth?: boolean
}

export const projects: Project[] = [
    {
        title: 'Agentic Dev Workflow for Claude Code',
        description:
            'Open-source Claude Code skills, subagents and tools that take an issue from ticket to reviewed pull request, with a human approving every decision that matters. The main workflow plans in read-only mode and waits for approval, writes a test that fails for the reason in the issue before fixing it, re-checks the fix in a real browser through the Chrome DevTools MCP server, runs tests, types and lint in parallel, then loops through AI code review (at most 3 rounds) and GitHub Copilot review triage (at most 5 rounds). Model routing keeps cost down: a Sonnet subagent drives the browser and an Opus subagent reviews the diff, both read-only, returning short structured reports with every finding tagged Verified or Likely. Extra skills backport merged fixes to release branches and draft tracker issues from checked facts. Ships a dependency-free Chrome DevTools Protocol driver (click, drag, console capture, network throttling) for Electron apps and webviews that the MCP server cannot reach, plus a script that turns before/after screenshots into a captioned demo video for each PR. A clean, generic rewrite of the workflow I used daily on a production monorepo.',
        image: '/images/projects/agentic-dev-workflow.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/agentic-dev-workflow',
        },
        isFeatured: true,
        isFullWidth: true,
    },
    {
        title: 'Code Recall',
        description:
            "MCP server that lets Claude Code, or any MCP client, search a Python repo in plain English through two read-only tools, search_code and get_function. Functions are parsed with Python's ast and stored in Postgres with pgvector, then ranked by BM25 over identifiers split into words and by CodeRankEmbed vector search, merged with reciprocal rank fusion. The evaluation is the point: each question is a real commit message, the right answers are the functions that commit changed, and search runs on the parent commit so the change is never visible. Tuned on Flask, then frozen and scored once on Scrapy, combined search reached 51.4% recall@5 against 40.4% for the strongest baseline (BM25), +11.0 points with a paired-bootstrap 95% interval of +9.1 to +12.8; on Flask it only ties BM25, and the write-up says so. A split at the embedding model's upload date shows memorization cannot explain vector search's lead. A Llama 3.1 8B agent allowed up to 8 tool calls found less than one combined search at over 80 seconds a question, and an ask command answers from retrieved code with path:line citations that code verifies. Every number traces to a results file recording the command, commits and model revision.",
        image: '/images/projects/code-recall.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Code-Recall',
        },
        isFeatured: true,
        isFullWidth: true,
    },
    {
        title: 'Work-Log Summarizer',
        description:
            "Python CLI that turns public GitHub activity into daily work logs and weekly summaries, written by Llama 3.2 3B running locally in Ollama. It treats the model's output as untrusted input: every highlight must cite the ids of the activity it came from, Pydantic validates the JSON against a schema, and a grounding check rejects any PR number, repository, commit hash or figure that does not appear in the cited activity. If the model errors or a check fails, a rule-based fallback writes the log and records why, so every active day still gets one. Activity comes from the GitHub GraphQL API with private repositories refused, replies are cached under a hash of input, model and prompt version, and counts and links are always added by code rather than the model. Tests run offline against injected fakes, with a separate evaluation script for model quality.",
        image: '/images/projects/work-log-summarizer.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/work-log-summarizer',
        },
        isFeatured: true,
    },
    {
        title: 'Distributed Rate Limiter',
        description:
            'Rate limiter that holds one shared limit across three FastAPI instances behind round-robin nginx, with no limit state kept in any instance. Each check-and-increment runs as a single atomic Lua script that takes its clock from Redis, so instances never disagree about a window boundary; a race demo shows a read-then-write version letting all 200 of 200 concurrent requests through a limit of 50 while the script holds at 50. Sliding-window-log and token-bucket algorithms sit behind one interface and switch by configuration, trading exactness against constant memory. Keys use cluster hash tags so a client’s state and metrics share a slot, tiered API keys return standard rate-limit headers and Retry-After, and the limiter fails open with a degraded header and error logs when Redis is unreachable. Runs with Docker Compose, with CI on GitHub Actions.',
        image: '/images/projects/rate-limiter.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Rate-Limiter',
        },
        isFeatured: true,
    },
    {
        title: 'Collabspace',
        description:
            'Real-time document editor where people write in the same document, see each other’s cursors, and keep typing through a dropped connection, with offline edits merged when it returns. Built with Next.js 16, React 19, Tiptap 3 and the Yjs CRDT in strict TypeScript, around a custom Node.js WebSocket sync server. Documents are shared by invite link, and the server checks the NextAuth session token and per-document access before sending anything, then again as the document changes, so removing someone also cuts off their open tabs. Yjs state is saved to Postgres after 10 seconds without an edit, keeping database writes independent of typing speed, and anything still pending is saved before a deploy stops the server. A suite of 51 Vitest tests runs the real sync server against a real Postgres on every pull request, and a failure blocks the merge. Terraform provisions AWS (VPC, EC2, ECR, SSM, IAM, Route53), and a 3-stage GitHub Actions pipeline ships 2 containers behind a Caddy TLS and WebSocket proxy, using OIDC so no AWS keys are stored. The front page has a working two-editor demo that needs no account.',
        image: '/images/projects/collabspace.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/collabspace',
        },
        demo: 'https://collabspace.dev',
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
        },
        isFeatured: true,
    },
    {
        title: 'Journey AI',
        description:
            'Writing assistant for journalists exploring a dataset, built with Next.js, Flask and MongoDB. Upload a CSV and a pandas, SciPy and scikit-learn analysis engine surfaces outliers, trends, distributions and associations for any column, rendered as interactive D3.js bar, line and scatter charts beside a Tiptap editor, so a writer can inspect a finding, open its chart and draft a paragraph in one workspace. A hypothesis panel sends selected findings and draft context to a hosted language model (Groq, or Hugging Face Inference Providers) and records thumbs-up or thumbs-down feedback. Drafts are saved with their dataset in MongoDB, and the editor detects when another tab saved a newer revision, keeping your edits on screen and explaining the conflict. Auth runs through NextAuth, and the app is deployed on Vercel and Render with a public demo dashboard.',
        image: '/images/projects/journeyai-dashboard.png',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/JourneyAI',
        },
        demo: 'https://journey-ai-5con.vercel.app/demo',
        isFeatured: true,
    },
    {
        title: 'Personal Website',
        description:
            'This site: a statically exported Next.js 16 portfolio whose home page is a wall of tiles modelled on the broadcast multiviewers I wrote software for at Evertz. The wall has three layouts, and its tiles swap by dragging on a desktop, with Move buttons from the keyboard, or by tapping a strip of pictures on a phone, so every arrangement is reachable without a mouse. Red marks a project with a live demo and green marks availability, and neither is signalled by colour alone, in light and dark themes that meet WCAG AA contrast with motion that respects the reduced-motion setting. One variable font, Archivo, sets the wide name, the condensed labels and the reading text from its width axis. A build step with sharp writes AVIF and WebP copies of the pictures at several widths, plus a portrait cropped for phones, and the styles travel inside the page instead of as a separate file. On a throttled phone test (Slow 4G with a 4x CPU slowdown) the largest picture appears in about 2.4 seconds, down from 3.5, and Lighthouse scores accessibility at 100. Built with React 19, TypeScript, Tailwind CSS 4 and shadcn/ui.',
        image: '/images/projects/personal-website.PNG',
        status: {
            text: 'View Source',
            link: 'https://github.com/mahadaziz/Updated-Personal-Website',
        },
        isFeatured: true,
    },
]
