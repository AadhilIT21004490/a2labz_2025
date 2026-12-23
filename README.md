# A2 Labz Website

[![A2 Labz](public/images/og.jpg)](https://a2labz.com)

The website of **A2 Labz**, an IT company with offices in Riyadh, Saudi Arabia and Colombo, Sri Lanka. It presents our services, projects and client testimonials in English and Arabic.

**Live site:** [a2labz.com](https://a2labz.com) · [العربية](https://a2labz.com/ar)

## Features

- **English and Arabic:** every page has its own address in each language (`/about` and `/ar/about`), with a full right-to-left layout for Arabic.
- **Services and portfolio:** a page for each service and project, created from data files.
- **Country pages:** [Saudi Arabia](https://a2labz.com/saudi-arabia) and [Sri Lanka](https://a2labz.com/sri-lanka).
- **Contact form:** sends enquiries by email.
- **Search engines:** page titles and descriptions, language links, structured data, a sitemap and `robots.txt`.
- **Responsive design:** works on phones, tablets and desktops, and respects the reduced-motion setting in the main animated sections.

## Built with

- [Next.js 14](https://nextjs.org) (App Router) and React 18
- Sass and Bootstrap 5
- Iconify for icons
- Nodemailer for the contact form

## Getting started

You need [Node.js](https://nodejs.org) 18.17 or later.

```bash
git clone https://github.com/AadhilIT21004490/a2labz_2025.git
cd a2labz_2025
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site runs without the email settings; only the contact form needs them.

### Email settings

Set these in `.env.local`, and in the hosting provider's settings for the live site.

| Variable | Purpose | Default |
|---|---|---|
| `SMTP_USER` | Account that sends the emails | Required |
| `SMTP_PASSWORD` | Password for that account. Gmail needs an [app password](https://support.google.com/accounts/answer/185833) | Required |
| `CONTACT_EMAIL` | Address that receives the enquiries | `SMTP_USER` |
| `SMTP_HOST` | Mail server | `smtp.gmail.com` |
| `SMTP_PORT` | Mail server port | `587` |
| `SMTP_SECURE` | `true` when using port 465 | `false` |

> Never commit `.env.local`. It holds real passwords and is ignored by Git.

### Commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates the production build |
| `npm start` | Runs the production build |

## Project structure

```text
public/images/        Images and logos
src/
├── middleware.js     Serves the Arabic pages under /ar
├── data/             Website content (see below)
└── app/
    ├── api/contact/  Sends the contact form by email
    ├── i18n/         Language and translation helpers
    ├── scss/         Styles
    ├── ui/           Components
    ├── seo.js        Titles, descriptions and language links
    ├── sitemap.js    Sitemap
    └── */page.jsx    Pages
```

## Updating the content

Most content is in `src/data`, so it can be changed without touching the components.

| File | Content |
|---|---|
| `testimonials.json` | Client testimonials |
| `portfolioData.json` | Projects |
| `services.json` | Service pages |
| `locations.json` | Saudi Arabia and Sri Lanka pages |
| `seo.json` | Page titles and descriptions for search engines |
| `socialLinks.json` | Social media links |
| `ar.json` | Arabic translations |

### Add a testimonial

Add an entry to `testimonials.json`. `photo`, `rating` and the Arabic fields (`roleAr`, `textAr`) are optional.

```json
{
  "name": "Client Name",
  "role": "CEO - Company",
  "roleAr": "الرئيس التنفيذي - Company",
  "photo": "/images/client.png",
  "rating": 5,
  "text": "What the client said.",
  "textAr": "ما قاله العميل."
}
```

### Add a project

Copy an existing entry in `portfolioData.json` and give it a new `id` and `slug`. Its page and sitemap entry are created automatically. To show it on the home page, add its `id` to `allowedIds` in `src/app/page.jsx`.

### Add a service

Copy an existing entry in `services.json` and give it a new `slug`. Then add it to the list in `src/app/ui/ServiceShowcase/index.jsx` and to the menu in `src/app/ui/Header/index.jsx`.

### Translate text

`ar.json` pairs each English text with its Arabic translation. The English must match the text on the page exactly. Anything without a translation is shown in English.

## Deployment

The live site is hosted on [Netlify](https://www.netlify.com). Add the email settings above as environment variables there.

## Contact

- **Email:** [contact.a2labz@gmail.com](mailto:contact.a2labz@gmail.com)
- **Website:** [a2labz.com/contact](https://a2labz.com/contact)
- **LinkedIn:** [A2 Labz](https://www.linkedin.com/company/a2-labz/)
- **Instagram:** [@a2labz](https://www.instagram.com/a2labz)

© A2 Labz. All rights reserved.
