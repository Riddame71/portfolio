# umersh.com

Portfolio site for **Umer Shahid**, a Product Owner and Business Analyst who is also open to Product Manager roles.

It is built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4 and Motion. Every page is prerendered at build time. The only code that runs per request is a small check that gives mistyped case-study links a real 404 (see `src/proxy.ts`), and there are no environment variables to set.

## Run it locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build, also runs the type check
npm run lint
```

## Edit the content

Most copy lives in three files. The exceptions are in components: the hero headline and intro paragraph in `src/components/home/hero.tsx` (the headline is repeated on the social card in `src/app/opengraph-image.tsx`), and the headings and intros of the Work, Approach, About, Contact and Testimonials sections, in their files under `src/components/home/`.

| File | What it controls |
| --- | --- |
| [`src/content/site.ts`](src/content/site.ts) | Name, headline stats, LinkedIn and email, approach, capabilities, career arc, toolkit, testimonials, SEO keywords |
| [`src/content/ai-workflow.ts`](src/content/ai-workflow.ts) | The Working with AI section: the sample review, the PackageX card and the guardrails |
| [`src/content/case-studies.ts`](src/content/case-studies.ts) | The six case studies, in display order |

The email address in `site.ts` appears in Contact (with a copy button), in the footer and in the page's search-engine data. The site has no photo or CV download on purpose: visitors find both on LinkedIn.

The Testimonials section stays hidden while `testimonials` in `site.ts` is empty. To show it, paste real recommendations, for example from LinkedIn, with the author's permission.

The sample review in the Working with AI section (`aiWorkflow.demo`) is an illustration. Keep its label visible, and never paste real client requests, names or data into it.

Each case study has the same fields: overview, challenge, role, responsibilities, approach, features, highlights, outcomes and learnings. An optional `decisions` list adds "Key decisions" cards, each with the options weighed, the decision and why.

Product illustrations are drawn in code, not screenshots. They are in [`src/components/visuals/`](src/components/visuals/).

**Adding or renaming a case study** also means updating its slug (the last part of its URL) in two other places:

1. [`src/content/slugs.ts`](src/content/slugs.ts), the list of case-study URLs. The type check fails until the slug is listed there and has an illustration in [`product-visuals.tsx`](src/components/visuals/product-visuals.tsx).
2. The `matcher` in [`src/proxy.ts`](src/proxy.ts). That file gives mistyped case-study links a real "page not found" response, and its matcher lists the known slugs so their pages skip the check. If you forget this step nothing breaks; the new page just takes one extra step on each visit.

## Deploy to Vercel

### Option A: from GitHub (recommended)

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Next.js, so keep the default build settings.
3. Click **Deploy**. Every later push to the main branch redeploys the site automatically.

### Option B: from your machine

```bash
npm i -g vercel
vercel          # first run links the project and creates a preview
vercel --prod   # production deploy
```

### Connect umersh.com

The site's canonical address is `https://www.umersh.com`. It is set in `site.url`, and the sitemap, social cards and canonical links are built from it.

1. In Vercel, open **Project → Settings → Domains**.
2. Add `www.umersh.com` and `umersh.com`. Make `www.umersh.com` the primary domain, so the bare domain redirects to it.
3. At your domain registrar, create the DNS records that Vercel shows for each domain (an `A` record for `umersh.com` and a `CNAME` for `www`). HTTPS certificates are issued automatically once DNS resolves.

### After the first deploy

- Paste `https://www.umersh.com` into [LinkedIn's Post Inspector](https://www.linkedin.com/post-inspector/) to check the share card.
- Submit `https://www.umersh.com/sitemap.xml` in [Google Search Console](https://search.google.com/search-console).
