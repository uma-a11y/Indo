# Indo American Stone

Wholesale website for Indo American Stone — an engineered quartz (IQ Quartz) and
natural stone distributor in Kearny, NJ. Built with Next.js (App Router) and
Sanity CMS. All materials, collections, and applied-look gallery photos are
fetched live from Sanity — nothing is hardcoded.

## Stack

- **Next.js 16** (App Router, React Server Components)
- **Tailwind CSS v4** for styling
- **Sanity** for content (materials, collections, applied looks), embedded at `/studio`

## Getting started

1. **Install dependencies** (already done if you're picking this up fresh):

   ```bash
   npm install
   ```

2. **Create a Sanity project** (skip if you already have one):
   - Go to [sanity.io/manage](https://www.sanity.io/manage) → Create project
   - Note the **Project ID** and **dataset name** (usually `production`)

3. **Configure environment variables** — edit `.env.local` (already gitignored)
   with your real values:

   ```
   NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
   NEXT_PUBLIC_SANITY_DATASET=production
   ```

4. **Run the dev server**:

   ```bash
   npm run dev
   ```

   - Site: [http://localhost:3000](http://localhost:3000)
   - CMS (Sanity Studio): [http://localhost:3000/studio](http://localhost:3000/studio) —
     log in with your Sanity account on first visit.

5. **Add content in Studio** — Materials, Collections and Applied Looks.
   Until content exists, each section of the site shows a friendly "add
   content in Studio" empty state instead of breaking, and any material
   without a photo falls back to an abstract stone-themed placeholder.

## Optional: seed sample content

To populate the site with sample IQ Quartz / granite / marble / quartzite
materials, collections, and applied looks (no photos — just structure, so you
can see the layout before your product photography is ready):

1. Create an **Editor** token at sanity.io/manage → your project → API → Tokens
2. Add it to `.env.local` as `SANITY_API_WRITE_TOKEN`
3. Run:

   ```bash
   npm run seed
   ```

## Content model

- **Material** — a single stone (name, category: IQ Quartz / Granite / Marble /
  Quartzite, images, origin, finishes, thickness, availability, optional
  collection reference). This is what the client adds for every new arrival.
- **Collection** — groups materials into a named line (e.g. an IQ Quartz
  collection). Optional per material.
- **Applied Look** — a photo of the material installed (countertop, island,
  vanity, flooring, feature wall, backsplash), optionally tagged with the
  material used. Powers both the Applied Looks gallery and the Visualizer page.

## Keeping content fresh

Pages revalidate every 60 seconds automatically. For instant updates when an
editor publishes in Studio, add a webhook in **Sanity → API → Webhooks**
pointing to `https://your-domain.com/api/revalidate`, with the same secret
value as `SANITY_REVALIDATE_SECRET` in your environment.

## Deploying

Recommended path: push to GitHub, then import the repo in
[Vercel](https://vercel.com/new) and add the same environment variables from
`.env.local` in the Vercel project settings.

## Project structure

```
app/(site)/         Marketing site routes (Home, Materials, About, Contact, ...)
app/studio/          Embedded Sanity Studio at /studio
app/api/revalidate/  On-demand ISR webhook endpoint
components/          UI split by area: layout, ui, materials, gallery, home, contact, visualizer
sanity/schemaTypes/  Sanity document schemas (material, collection, appliedLook)
sanity/lib/          Sanity client, GROQ queries, image URL builder, fetch helper
sanity/seed.ts       Optional sample-content seed script
```
