# Developer Portfolio

Modern, responsive, dark-themed portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Customization

All editable portfolio content is separated inside `src/data/`:

- `src/data/profile.ts` — Name, roles, bio, highlights, contact settings, and social links
- `src/data/navigation.ts` — Sticky navbar links
- `src/data/skills.ts` — Interactive Tech Stack categories & skill details
- `src/data/projects.ts` — Featured projects, filter categories, features, and architecture breakdowns

## Local Development

```bash
npm install
npm run dev
```

## Publish on GitHub Pages

This repository includes an automated GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Open your repository on GitHub: **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Every push to `main` automatically builds and publishes the site to:
   `https://<username>.github.io/<repo-name>/`
