# Sahan Ransika Kumara — Portfolio

A responsive, space-inspired personal portfolio built with Next.js App Router, TypeScript, Tailwind CSS and Lucide React.

## Features
- Dark navy space background with animated stars, orbiting planets and a moving rocket
- Hero, About, Skills, Projects and Contact sections
- Profile and hero images hosted on Cloudinary
- Responsive mobile navigation
- EmailJS contact form (optional; configure environment variables)
- Download CV button (add your PDF to `public/cv/`)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## EmailJS setup
Create a service and email template in EmailJS, then add the three values to `.env.local`. The template should accept `name`, `email` and `message`. Without these variables the form displays a helpful configuration message rather than pretending the email was sent.

## Add your CV
Place your PDF at `public/cv/Sahan_Ransika_Kumara_CV.pdf`. The Download CV link points to this file.

## Push this project to GitHub `main`

Create an empty GitHub repository, then run:

```bash
git init
git add .
git commit -m "Initial Next.js portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

If the repository already has a `main` branch and you want to replace its contents, first make a backup or clone it and review the changes. Do not force-push unless you intentionally want to overwrite remote history.
