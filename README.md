# Omar Hussain · Interactive Portfolio

A personal portfolio you can walk through. Explore a small art gallery where each exhibit introduces a project, a part of my background, or something I enjoy building.

I’m Omar Hussain, a Senior Front-End Engineer based in Cairo, Egypt. This repository brings together my selected work, experience, and technical writing in an interactive web experience.

**[Visit the portfolio](https://omar-portfolio-gold.vercel.app/)** · **[LinkedIn](https://www.linkedin.com/in/alhussain23/)** · **[GitHub](https://github.com/Omarhussian)**

## Explore the gallery

- Walk between illustrated exhibits covering fintech, travel, 3D commerce, and AI/security work.
- Open project details in animated book spreads, with page turns between projects.
- Discover my experience, skills, and MDX articles inside the gallery.
- Use the gallery map to travel directly to an exhibit.
- Switch to **List view** at `/classic` for a conventional portfolio layout.
- Find the playable Snake arcade cabinet.
- Start a collaboration enquiry through your email app.

The gallery is built with React, SVG artwork, and CSS animation. It supports keyboard and pointer input, responsive layouts, reduced-motion preferences, and shareable exhibit URLs such as `/?view=about`.

### Controls

| Action | Control |
| --- | --- |
| Walk | Left / right arrows or A / D |
| Run | Hold Shift while walking |
| Hop | Space, W, or up arrow |
| Open a nearby exhibit | E or Enter |
| Close a book | Escape or the close button |
| Travel to an exhibit | Select a stop on the gallery map |

On touch devices, use the gallery’s pointer controls and tap exhibits to explore.

## Stack

- **Next.js 16** with the App Router and **React 19**
- **TypeScript**
- **Tailwind CSS 4** and CSS Modules
- **Framer Motion** for portfolio animations
- **SVG** illustrations and a custom movement/camera hook for the gallery
- **MDX**, with syntax highlighting, for technical articles
- **Lucide React** icons

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/Omarhussian/omar-portfolio.git
cd omar-portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To use another port:

```bash
npm run dev -- --port 3002
```

### Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Check the source with ESLint |
| `npm run build` | Type-check and create the production build |
| `npm start` | Serve the production build |

## Project structure

```text
content/posts/                 MDX articles and frontmatter
src/app/                       App Router pages and metadata
  blog/                        Article index and individual posts
  classic/                     Conventional portfolio view
src/components/
  GalleryHome.tsx               Server-rendered gallery entry and text content
  gallery/
    content.ts                  Project descriptions, experience, and skills
    exhibits.ts                 Exhibit positions and gallery dimensions
    Gallery.tsx                 Exhibit URL state and navigation
    GalleryStage.tsx            Gallery scene
    useWalker.ts                Movement, camera, and input handling
    GalleryDialog.tsx           Project books and other exhibit dialogs
    artworks/                   SVG exhibit illustrations
    book/                       Book page layouts
  blog/                        Article UI
src/lib/mdx.ts                 Article loading and metadata
public/                        Static assets
```

## Updating the content

Edit `src/components/gallery/content.ts` to update the gallery’s projects, experience, and skills. Gallery positions and exhibit labels live in `src/components/gallery/exhibits.ts`; illustrations live in `src/components/gallery/artworks/`.

The classic view has its own components, so update those too when changing shared portfolio information. Add articles as `.mdx` files in `content/posts/`, following an existing article’s frontmatter.

The collaboration form validates the message locally and opens a `mailto:` draft. It does not send email through a server. Its destination is configured in `src/components/gallery/CollaborateForm.tsx`.

## Deployment

Build and deploy as a Next.js application, for example through Vercel with this GitHub repository connected.

Set `NEXT_PUBLIC_URL` to the deployment’s public origin, such as `https://omar-portfolio-gold.vercel.app`, so canonical URLs and article-sharing metadata use the correct domain. Local development works without this variable. The build uses `next/font/google` to fetch the Geist fonts, so it needs network access during the build.

## Contact

For roles, freelance projects, or collaboration: [omarh3795@gmail.com](mailto:omarh3795@gmail.com).

Project names and brands identify the work presented; this portfolio does not imply endorsement by those organizations.
