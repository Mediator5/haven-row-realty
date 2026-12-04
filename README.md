# Haven Row Realty

A concept real estate website for first-time buyers and growing families. It includes listings, neighborhood guides, an affordability calculator and lead forms that send email.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS 4**, **Motion** (Framer Motion) for animation, **Lenis** for smooth scrolling and **Nodemailer** for email.

---

## Run it locally

You need **Node.js 20.9 or newer** (Node 22 LTS recommended).

```bash
npm install
cp .env.example .env.local      # on Windows PowerShell: copy .env.example .env.local
npm run dev
```

Open http://localhost:3000.

> In development, if SMTP is **not** configured, form submissions still succeed. The email that would have been sent is printed in the terminal, so you can test every form without an email account.

Production build:

```bash
npm run build
npm start
```

---

## Pages

| Route | What it is |
| --- | --- |
| `/` | Home: hero search, scroll-driven "doorway" reveal, pinned horizontal listings, sticky 4-step process, neighborhoods, affordability calculator, testimonials, team, playbook download, consultation form |
| `/listings` | All homes with animated filters (neighborhood, price, beds, type, sort) and listing alerts |
| `/listings/[slug]` | Listing detail: photo gallery with lightbox, facts, monthly payment estimator, tour request form, agent card |
| `/neighborhoods` | Comparison table and guide cards |
| `/neighborhoods/[slug]` | Neighborhood guide: stats, highlights, local favorites, homes for sale, alerts |
| `/buyers` | First-time buyer guide: savings, loan types, down payment assistance, timeline, playbook, FAQ |
| `/affordability` | Full affordability calculator with pre-approval lead form |
| `/sell` | Home valuation form and move-up options for growing families |
| `/about` | Story, values and team |
| `/contact` | Consultation booking and general contact form |
| `/privacy` | Privacy policy and fair housing statement |

---

## Lead forms and email

Every form posts to **`/api/leads`** (`src/app/api/leads/route.ts`). The route:

1. validates the fields (`src/lib/leads.ts`, using Zod),
2. blocks spam with a hidden honeypot field and a rate limit of 6 submissions per IP per 10 minutes,
3. emails the lead to the right inbox, with **Reply-To** set to the person's email so you can answer directly,
4. sends the person a branded confirmation email (turn off with `LEADS_AUTO_REPLY=false`),
5. pushes a `generate_lead` event to `window.dataLayer` for Google Tag Manager / Analytics conversion tracking.

### Which inbox gets which form

| Form | Where it appears | Env variable |
| --- | --- | --- |
| Buyer consultation | Home, Contact, bottom of most pages | `LEADS_TO_BUYERS` |
| Pre-approval / affordability | Home, `/affordability` | `LEADS_TO_BUYERS` |
| Listing alerts | `/listings`, neighborhood pages | `LEADS_TO_BUYERS` |
| Tour request | Every listing page | `LEADS_TO_TOURS` |
| Home valuation | `/sell` | `LEADS_TO_SELLERS` |
| Buyer playbook | Home, `/buyers`, pop-up card | `LEADS_TO_MARKETING` |
| Newsletter | Footer | `LEADS_TO_MARKETING` |
| General contact | `/contact` | `LEADS_TO_GENERAL` |

Any variable left empty falls back to `LEADS_TO_DEFAULT`. To send one form to several people, separate addresses with commas.

### Setting up SMTP

Fill in `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` and `MAIL_FROM` in `.env.local` (and in your host's environment settings when you deploy). `.env.example` has settings for Gmail / Google Workspace, Microsoft 365, Resend and SendGrid.

**Gmail / Google Workspace:** turn on 2-Step Verification, create an **App Password** (Google Account → Security → App passwords) and use it as `SMTP_PASS`. Your normal password will not work.

In production, if SMTP is missing the form shows a friendly error with your phone number, so leads are never silently lost.

---

## Images

Photos come from [Unsplash](https://unsplash.com) and are served through `next/image` (allowed in `next.config.ts`). Every photo ID lives in **`src/lib/images.ts`**. To swap a photo, change its ID there. To use your own photos, drop them in `public/` and pass a local path instead of `u(...)`.

## Content

Listings, neighborhoods, team, testimonials and FAQs are in **`src/lib/data.ts`**. Contact details (phone, email, address, hours) are in the `site` object at the top of the same file.

## Design

- **Colors** (`src/app/globals.css`): ink navy `#102A3C`, marigold `#F2B43C`, mist blue `#EAF1F4`, blush `#F6DED7`, sage `#5F8F78`.
- **Type:** Bricolage Grotesque for headings, Figtree for body text (self-hosted via Fontsource, no Google Fonts request).
- **Signature shape:** the front-door arch used on images throughout, which opens to full screen in the home page scroll reveal.
- **Motion:** respects the visitor's "reduce motion" setting; smooth scrolling is turned off for those visitors.

## Deploy

The easiest host is [Vercel](https://vercel.com): import the GitHub repo, add the variables from `.env.example` under **Settings → Environment Variables**, and deploy. Any Node host that runs `npm run build && npm start` also works.
