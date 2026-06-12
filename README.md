# Project 1 — Portfolio Website

## Features

- **Hero** — Name, tagline, profile image, animated stats, CTA buttons
- **About** — Education, interests, career goals
- **Skills** — Filterable animated skill cards with proficiency bars
- **Projects** — Featured projects with screenshots, tech stack, GitHub/live links, challenges & solutions
- **Experience & Leadership** — Timeline layout for work and leadership roles
- **Certifications & Achievements** — Dual timeline for credentials and awards
- **Resume** — Download and preview section
- **Testimonials** — Auto-rotating carousel
- **Contact** — EmailJS-powered form with social links
- **Dark/Light mode** — System-aware theme toggle
- **Responsive** — Mobile-first design with glassmorphism and Framer Motion animations
- **SEO** — Open Graph, Twitter cards, semantic HTML

## Tech Stack

- [Next.js 15](https://nextjs.org/) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [EmailJS](https://www.emailjs.com/) for contact form
- [next-themes](https://github.com/pacocoursey/next-themes) for dark mode
- [Lucide React](https://lucide.dev/) icons

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customization

All portfolio content lives in **`data/portfolio.ts`**. Update:

- Personal info (`siteConfig`, `heroContent`, `aboutContent`)
- Skills, projects, experience, certifications, testimonials
- Social links and navigation

### Profile Image

Replace the `profileImage` URL in `heroContent` or add a local image to `public/` and reference it.

### Resume

Place your PDF at `public/resume/Atharva_Sharma_Resume.pdf` (or update `siteConfig.resumeUrl`).

### Contact Form

1. Create a free account at [EmailJS](https://www.emailjs.com/)
2. Set up an email service and template
3. Add your IDs to `.env.local`:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=...
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=...
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=...
```

Template variables: `from_name`, `from_email`, `message`

## Deploy

Deploy to [Vercel](https://vercel.com/) with one click:

```bash
npm run build
```

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout, fonts, SEO metadata
│   ├── page.tsx        # Main page composing all sections
│   └── globals.css     # Tailwind + theme variables
├── components/
│   ├── layout/         # Header, Footer, ThemeToggle
│   ├── sections/       # Hero, About, Skills, etc.
│   ├── ui/             # Reusable Button, SectionHeading, etc.
│   └── providers/      # ThemeProvider
├── data/
│   └── portfolio.ts    # All content (edit this!)
└── lib/
    └── utils.ts        # cn(), scrollToSection()
```

## License

MIT
