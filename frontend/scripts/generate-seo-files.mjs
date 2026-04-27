import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');

const siteUrl = (process.env.VITE_SITE_URL || process.env.SITE_URL || 'https://hotelgreenpark.com').replace(/\/+$/, '');
const apiBaseUrl = (process.env.SITEMAP_API_BASE_URL || process.env.VITE_API_BASE_URL || 'http://localhost:5000').replace(/\/+$/, '');

const staticRoutes = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/rooms', changefreq: 'weekly', priority: '0.9' },
  { path: '/events', changefreq: 'weekly', priority: '0.9' },
  { path: '/dining', changefreq: 'weekly', priority: '0.9' },
  { path: '/gallery', changefreq: 'weekly', priority: '0.8' },
  { path: '/blog', changefreq: 'daily', priority: '0.9' },
  { path: '/about', changefreq: 'monthly', priority: '0.7' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/careers', changefreq: 'weekly', priority: '0.7' },
  { path: '/privacy-policy', changefreq: 'yearly', priority: '0.4' },
  { path: '/terms-and-conditions', changefreq: 'yearly', priority: '0.4' },
];

const escapeXml = (value) => String(value)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

const toUrl = (routePath) => `${siteUrl}${routePath.startsWith('/') ? routePath : `/${routePath}`}`;

const fetchBlogRoutes = async () => {
  const fallbackIds = ['default-1', 'default-2', 'default-3', 'default-4'];

  try {
    const response = await fetch(`${apiBaseUrl}/api/cms/blogs`, {
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const posts = await response.json();
    if (!Array.isArray(posts) || posts.length === 0) {
      return fallbackIds.map((id) => ({ path: `/blog/${id}` }));
    }

    return posts
      .filter((post) => post && post.id)
      .map((post) => ({
        path: `/blog/${post.id}`,
        lastmod: post.updatedAt || post.createdAt,
      }));
  } catch (error) {
    console.warn('[sitemap] Blog fetch failed, using fallback blog IDs.', error.message);
    return fallbackIds.map((id) => ({ path: `/blog/${id}` }));
  }
};

const buildSitemapXml = (routes) => {
  const urlEntries = routes.map((route) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(toUrl(route.path))}</loc>`,
    ];

    if (route.lastmod) {
      lines.push(`    <lastmod>${escapeXml(new Date(route.lastmod).toISOString())}</lastmod>`);
    }
    if (route.changefreq) {
      lines.push(`    <changefreq>${escapeXml(route.changefreq)}</changefreq>`);
    }
    if (route.priority) {
      lines.push(`    <priority>${escapeXml(route.priority)}</priority>`);
    }

    lines.push('  </url>');
    return lines.join('\n');
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urlEntries,
    '</urlset>',
    '',
  ].join('\n');
};

const buildRobotsTxt = () => [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${toUrl('/sitemap.xml')}`,
  '',
].join('\n');

const main = async () => {
  await mkdir(publicDir, { recursive: true });

  const blogRoutes = await fetchBlogRoutes();
  const allRoutes = [...staticRoutes, ...blogRoutes];

  await writeFile(path.join(publicDir, 'sitemap.xml'), buildSitemapXml(allRoutes), 'utf8');
  await writeFile(path.join(publicDir, 'robots.txt'), buildRobotsTxt(), 'utf8');

  console.log(`[sitemap] Generated ${allRoutes.length} routes at ${path.join(publicDir, 'sitemap.xml')}`);
};

main().catch((error) => {
  console.error('[sitemap] Failed to generate SEO files:', error);
  process.exitCode = 1;
});
