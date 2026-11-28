import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const projectRoot = path.resolve(__dirname, '..')
const distDir = path.resolve(projectRoot, 'dist')

const DEFAULT_SITE_URL = 'https://rkconsultant.vercel.app/'

function readEnvFile() {
  const envPath = path.resolve(projectRoot, '.env')
  const values = {}

  if (!fs.existsSync(envPath)) return values

  fs.readFileSync(envPath, 'utf-8')
    .split(/\r?\n/)
    .forEach((line) => {
      const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/i)
      if (!match) return

      const value = match[2].trim().replace(/^['"]|['"]$/g, '')
      values[match[1]] = value
    })

  return values
}

function normalizeUrl(value) {
  const trimmed = (value || DEFAULT_SITE_URL).trim()
  return trimmed.endsWith('/') ? trimmed : `${trimmed}/`
}

const env = readEnvFile()
const siteUrl = normalizeUrl(process.env.VITE_SITE_URL || env.VITE_SITE_URL)

const templatePath = path.resolve(distDir, 'index.html')
const template = fs.readFileSync(templatePath, 'utf-8')

const { render } = await import('../dist-ssr/entry-server.js')
const appHtml = render()

const rootPlaceholder = '<div id="root"></div>'
if (!template.includes(rootPlaceholder)) {
  throw new Error('Could not find the root placeholder in dist/index.html')
}

const finalHtml = template.replace(rootPlaceholder, `<div id="root">${appHtml}</div>`)
fs.writeFileSync(templatePath, finalHtml)

fs.writeFileSync(
  path.resolve(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`,
)

fs.writeFileSync(
  path.resolve(distDir, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <url>',
    `    <loc>${siteUrl}</loc>`,
    '    <changefreq>weekly</changefreq>',
    '    <priority>1.0</priority>',
    '  </url>',
    '</urlset>',
    '',
  ].join('\n'),
)

console.log(`Prerendered dist/index.html successfully for ${siteUrl}`)
