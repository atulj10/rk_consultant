# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## SEO build & domain switching

`npm run build` now builds the client, builds the SSR entry, prerenders the full React tree into `dist/index.html`, and regenerates `dist/robots.txt` and `dist/sitemap.xml`.

Set `VITE_SITE_URL` in `.env` (and in Vercel → Project Settings → Environment Variables) to the live domain, including the trailing slash. It is used for the canonical tag, Open Graph URL, JSON-LD, robots.txt and sitemap.xml.

Current value: `https://rkenterprise1.vercel.app/`

When connecting a `.in` or `.com` domain: update `VITE_SITE_URL`, redeploy, verify the new domain in Google Search Console and Bing Webmaster Tools, then use Search Console's **Change of Address** tool to transfer ranking signals from the `.vercel.app` property.
