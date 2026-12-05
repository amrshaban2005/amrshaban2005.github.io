# Amr Ahmed's portfolio

Static Astro portfolio with Tailwind CSS and TypeScript.

## Development

Use Node.js 24 and install dependencies with `npm ci`.

```sh
npm run dev -- --background
npm run check
npm run build
```

Manage the development server with `npm run astro -- dev status`,
`npm run astro -- dev logs`, and `npm run astro -- dev stop`.

## GitHub Pages deployment

1. Push this project, including `package-lock.json` and `.github/workflows/deploy.yml`, to the `main` branch of your GitHub repository.
2. Open **Settings → Pages** and select **GitHub Actions** as the source.
3. Open **Actions → Check and deploy to GitHub Pages** to follow the deployment. If needed, select **Run workflow** on `main` after enabling Pages.

Pull requests to `main` run type checks and a production build. Pushes to `main`
also deploy the successful build. The workflow can be run manually on `main`.
No personal access token or additional dependency is required.

During Actions builds, `astro.config.mjs` reads GitHub's `GITHUB_REPOSITORY`
variable to set the public URL and repository path automatically. A repository
named `<username>.github.io` uses `/`; other repositories use `/<repository>/`.
Local development uses `/`.

For a local build that simulates a project Pages URL:

```sh
GITHUB_REPOSITORY=amrshaban2005/my-portfolio npm run build
```

All pages retain `noindex, nofollow`. No sitemap is generated. The résumé is
linked from Google Drive; no résumé PDF is published with the site. Local
`docs/` files are ignored by Git and are not included in `dist/`.
