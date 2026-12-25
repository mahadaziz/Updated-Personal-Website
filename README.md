# Personal Website

Welcome to my personal website project! This repository contains the code for my personal website, where I showcase my portfolio, projects, and other information about myself.

The website is built using [Next.js](https://nextjs.org/) as the build tool, [Shadcn UI](https://ui.shadcn.com/) as the JavaScript library for building user interfaces, [Tailwind CSS](https://tailwindcss.com/) for styling, and [TypeScript](https://www.typescriptlang.org/) for type checking and improved developer experience.

The website is hosted on [https://www.mahadaziz.com/](https://www.mahadaziz.com/), and you can visit it to see the live version.

[![CodeQL](https://github.com/mahadaziz/Updated-Personal-Website/actions/workflows/github-code-scanning/codeql/badge.svg)](https://github.com/mahadaziz/Updated-Personal-Website/actions/workflows/github-code-scanning/codeql)
[![🛡️ GitGuardian scan](https://github.com/mahadaziz/Updated-Personal-Website/actions/workflows/gitguardian.yml/badge.svg)](https://github.com/mahadaziz/Updated-Personal-Website/actions/workflows/gitguardian.yml)

## Table of Contents

-   [Personal Website](#personal-website)
    -   [Table of Contents](#table-of-contents)
    -   [Prerequisites](#prerequisites)
    -   [Technologies Used](#technologies-used)
    -   [Usage](#usage)
        -   [Development](#development)
        -   [Production](#production)
    -   [Project Structure](#project-structure)
    -   [Contributing](#contributing)
    -   [License](#license)
    -   [Contact](#contact)

## Prerequisites

-   [Node.js](https://nodejs.org/) 20.9 or newer (LTS version recommended)
-   [pnpm](https://pnpm.io/) (the commit hooks use it) or [npm](https://www.npmjs.com/)
-   [Git](https://git-scm.com/) (Optional, but recommended)

## Technologies Used

-   [Next.js](https://nextjs.org/) — The React framework for production
-   [shadcn/ui](https://ui.shadcn.com/) — Beautiful design components for modern web applications
-   [Tailwind CSS](https://tailwindcss.com/) — A utility-first CSS framework for rapid UI development
-   [TypeScript](https://www.typescriptlang.org/) — A typed superset of JavaScript that compiles to plain JavaScript

## Usage

### Development

To work on the project locally, ensure you have Node.js installed on your machine.

-   Clone the repository:

```bash
git clone https://github.com/mahadaziz/Updated-Personal-Website.git
```

-   Navigate to the project directory:

```bash
cd Updated-Personal-Website # or open the directory in your file explorer
```

-   Install dependencies:

```bash
npm install  # or `pnpm install` if you prefer pnpm
```

-   Create a file named `.env.local` in the project directory with the address the site is served from (the build fails without it):

```bash
NEXT_PUBLIC_BASE_URL=https://www.mahadaziz.com
```

-   Start the development server:

```bash
npm run dev  # or `pnpm run dev` if you prefer pnpm
```

-   Open your browser and visit [`http://localhost:3000`](http://localhost:3000) to view the website locally.

### Production

To build the project for production deployment, run:

```bash
npm run build  # or `pnpm run build` if you prefer pnpm
```

The optimized production-ready static assets will be generated in the `out` directory (the project uses Next.js static export). You can then host these files on any static web server to make the website accessible online.

To look at the built site locally, run `pnpm serve` and open the address it prints.

### Images and icons

Static export cannot resize images on request, so the site ships copies made ahead of time.

-   Put an original picture in `assets/images` (project pictures in `assets/images/projects`) and refer to it from `src/data` as `/images/...`. `pnpm dev` and `pnpm build` run `scripts/images.mjs` first, which writes AVIF and WebP copies at several widths to `public/images/gen` and records them in `src/data/images.generated.json`. Both are committed, so a deploy does not have to make them again. Folders in `assets/images` whose names start with `_` are skipped.
-   The tab and home-screen icons are drawn from `assets/icon.svg`. Run `pnpm icons` after changing it.
-   `public/images/open-graph.jpg` (shown when a page is shared) and the Personal Website project picture are screenshots of the home page, and need retaking by hand when its design changes.

### The wall

The top of the home page is a wall of tiles that works like a broadcast multiviewer. Its tiles are the portrait and the featured projects from `src/data/projects.ts`: projects marked `isFullWidth` take the three larger tiles, and a project with a `demo` link gets the red tally light. The layouts are plain numbers in `src/components/wall/layouts.ts`.

### Blog

The blog is hidden until it has a post. `src/data/routes.ts` explains how to bring it back, and `src/styles/blog.css` holds the styles for posts.

## Project Structure

The project structure is as follows:

-   `assets`: Original pictures and the icon drawing. Not deployed.
-   `public`: Stores static assets like images, and icons.
-   `scripts`: Makes the resized images and the icons.
-   `src`: Contains the source files for the website.
    -   `app`: Contains the Next.js pages for the website.
    -   `components`: Contains the React components used in the website.
    -   `data`: Contains the data files for the website.
    -   `lib`: Contains the utility functions and helper modules for the website.
    -   `styles`: Contains the Tailwind CSS styles for the website.
-   `components.json`: shadcn/ui components configuration.
-   `eslint.config.mjs`: ESLint configuration.
-   `postcss.config.mjs`: PostCSS configuration.
-   `src/styles/globals.css`: Tailwind CSS configuration (Tailwind 4 is configured in CSS) and the design tokens.
-   `tsconfig.json`: TypeScript configuration.

## License

This project is licensed under the [MIT License](LICENSE). It began from a personal website template by BadEnd, whose copyright notice is kept in the licence file.

Happy coding! 🚀

---
