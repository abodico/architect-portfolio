# Stone & Light project documentation

Stone & Light is a portfolio for an architect based in Abu Dhabi. Visitors browse selected work and individual project galleries, read about the architect's services and achievements, and get in touch by email. Editors manage the content in Payload and can preview changes before publishing.

The application uses Next.js App Router, React, TypeScript, Payload CMS, and SQLite. Next.js serves the public site, Payload Admin, and the REST API from the same application. For local setup and commands, see the [README](README.md).

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Homepage with published content and selected projects. |
| `/projects/[slug]` | Published project page with a cover image, description, optional role, and gallery. The project title and description also provide the page metadata. |
| `/admin` | Payload dashboard for managing content and users. |
| `/api/[...slug]` | Payload REST endpoints for collections, globals, authentication, and media. |
| `/preview` | Authenticated Live Preview for the Homepage global. |
| `/preview/project/[id]` | Authenticated Live Preview for a project. A new project needs a saved draft before it has an ID for this route. |

## Where to make changes

| File or directory | Responsibility |
| --- | --- |
| [Public and preview routes](<src/app/(site)>) | Route entry points, page metadata, and the public layout. |
| [Payload routes](<src/app/(payload)>) | Admin shell, generated import map, and REST route handlers. |
| [Payload configuration](src/payload.config.ts) | Database adapter, schemas, access rules, and preview URLs. |
| [Server-side data access](src/site-data.ts) | Published homepage and project-list queries, plus authentication for preview routes. |
| [Portfolio components](src/components/portfolio.tsx) | Shared rendering for the public website and Live Preview. |
| [Live Preview components](src/components/live-portfolio.tsx) | Client-side updates to the preview as the editor types. |
| [Portfolio styles](<src/app/(site)/styles.css>) | Color and typography variables, layouts, focus states, and mobile breakpoints. |
| [Sample content](src/content.ts) and [seed script](src/seed.ts) | Homepage defaults, suggested services, and illustrative projects. |
| [Generated types](src/payload-types.ts) and [migrations](src/migrations) | TypeScript model and database schema history. |

## Content model

| Payload model | What editors manage |
| --- | --- |
| **Homepage** (`home` global) | Architect name, hero copy and image, selected work heading, services, testimonials, biography, achievements, and contact email. |
| **Projects** (`projects` collection) | Title, unique lowercase hyphenated slug, category, location, description, required cover image, optional role and gallery, display order, and demo status. The homepage sorts published projects by display order, then by title. |
| **Media** (`media` collection) | Images and required alt text. The hero, project covers, and gallery entries reference this collection. The local adapter stores uploads in `media/` by default. |
| **Users** (`users` collection) | Payload Admin accounts used to edit content and open draft previews. |

When **Show Services** is enabled, an empty services list displays labeled suggestions. Testimonials appear once there is a published entry with a quote and name. Achievements appear once there is a published entry with a title. Replace the illustrative projects, generated images, and placeholder email with the architect's own content.

## Publishing and Live Preview

1. Edit **Globals → Homepage** or open a project under **Collections → Projects**.
2. Open **Live Preview** to see edits in the portfolio layout while typing. The homepage preview uses the current homepage draft with the published project list.
3. Save a draft to return to the changes later. Use **Publish** when the content is ready for visitors.

Public pages read published records through the server-side Payload Local API. Preview routes check the editor session before reading drafts. Payload Admin sends preview updates to the embedded page, which resolves media relationships and renders the latest update using the same components as the public site. Preview routes carry a `noindex` directive.

## Maintenance

- Run `npm run generate` after changing the Payload schema. This regenerates the CMS types and admin import map.
- Create a SQLite migration when a schema change affects existing databases. Use `pnpm exec payload migrate:create <name>` to generate it, then review the migration and test it against a disposable database before applying it to an existing one.
- Use `npm run seed` to populate a local database with the illustrative projects and starter homepage. SQLite content and uploaded media are stored separately, so a backup of local edits includes both `portfolio.db` and `media/` when the default paths are in use.
- Run `npm run typecheck` and `npm run build` after code changes. For changes to content rendering, also check a narrow mobile viewport, keyboard navigation, and the draft-to-publish flow in Payload.
