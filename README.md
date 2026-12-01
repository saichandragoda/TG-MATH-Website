# TG MATH Website

Responsive React + TypeScript + Vite website for TG MATH. This is a static website: there is no online admin screen or database. Updates are made in the files below and become public after the updated site is deployed.

## Requirements
- Node.js 20 or newer (recommended)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL Vite prints in the terminal.

## Build for production
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Where to update website content

- `src/data/siteContent.ts` — shared logo paths, contact email addresses, and footer tagline.
- `src/data/directors.ts` — Board of Directors names, designations, and photo paths.
- `src/data/careerOpenings.ts` — job titles, descriptions, locations, details, JD PDF paths, and whether a role is open.
- `src/App.tsx` — homepage text, sections, and navigation.
- `src/Pages/MathNuagePage.tsx` — MATH Nuage page text and content.
- `src/styles/` — layout, colors, typography, and responsive styling.
- `public/images/logos/` — logo image files.
- `public/images/board/` — director photographs.
- `public/careers/` — job description PDF files.

## Add or update a director

1. Copy the official photograph into `public/images/board/`, for example `minister-planning.jpg`.
2. Edit the matching entry in `src/data/directors.ts`: set `name` and set `photo` to `/images/board/minister-planning.jpg`.
3. Keep the existing `designation` unless TG MATH provides an updated official designation.

For example, update the matching entry like this:

```ts
{ name: 'Official Name', designation: 'Minister of Planning – Chairman', photo: '/images/board/minister-planning.jpg' },
```

The website shows a placeholder when `name` or `photo` has not been supplied.

## Post or close a job

1. Copy the JD PDF into `public/careers/`, for example `data-analyst-jd.pdf`.
2. Add a `CareerOpening` entry to the array in `src/data/careerOpenings.ts`, including a unique `id`, `title`, `description`, `location`, `details`, `jdPdf: '/careers/data-analyst-jd.pdf'`, and `isOpen: true`.
3. To close a role, change its `isOpen` value to `false`. Its details remain in the file but it no longer appears on the public Careers page. You can remove the entry later if it is no longer needed.

Example job entry:

```ts
{
  id: 'data-analyst',
  title: 'Data Analyst',
  description: 'Short summary of the role.',
  location: 'Hyderabad, Telangana',
  details: 'Add experience, skills, and other role information here.',
  jdPdf: '/careers/data-analyst-jd.pdf',
  isOpen: true,
},
```

Each open role automatically includes the resume email link configured in `src/data/siteContent.ts`.

## Replace a logo

1. Copy the new image into `public/images/logos/`.
2. Update the matching `src` in `src/data/siteContent.ts` to its public path.
3. The Telangana, Department of Planning, and DST supplied lockup is `/images/logos/telangana-dst-logos.png`; it is shown as one combined image to preserve the original artwork. The TG MATH logo entry uses `/images/logos/2.png`.

## Preview locally

1. Open the project folder in VS Code and edit the files above.
2. Run `npm run dev` in the VS Code terminal to preview changes locally.
3. Run `npm run build` to check and create the production site in `dist/`.

## Publish a team review site with Netlify

The project is configured in `netlify.toml` to build with `npm run build`, publish `dist/`, and support direct links to routes such as `/careers` and `/board-of-directors`.

1. Create a GitHub repository for this project. A private repository is fine; do not upload `node_modules/`, `dist/`, or secrets.
2. Push the project files to that repository.
3. Sign in to Netlify, choose **Add new site → Import an existing project**, and connect the GitHub repository.
4. Netlify reads the build and publish settings from `netlify.toml`. Deploy the site and share the generated `*.netlify.app` URL with reviewers.
5. To share changes for review, create a branch or pull request. Netlify can build a deploy preview for the branch/PR; merge approved changes to publish them to the main site.

After the initial connection, pushing changes to the connected repository triggers a new build and deployment. The Netlify plan has usage limits that may change; check the current plan before publishing for ongoing team use.

Only people with access to the project files and its deployment account can publish changes. Do not put passwords, API keys, or other secrets in these public website files.

## Project structure

- `src/App.tsx` — shared header/navigation, homepage, routes, and footer
- `src/Pages/` — standalone pages
- `src/data/` — editable structured website content
- `src/styles/` — global and page-specific styles
- `public/` — images and downloadable files served as-is

The Platforms menu lists AI Career Finder and CaseLab as options only; neither platform is integrated. The Programs menu opens the internal MATH Nuage page at `/math-nuage`.
