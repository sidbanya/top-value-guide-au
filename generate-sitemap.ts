import fs from "fs";
import path from "path";
import { SITE_URL } from "./src/app/constants/index.ts";
import { CategoryModel } from "./src/app/model/category.ts";
import { KeywordModel } from "./src/app/model/keyword.ts";
import { ProductService } from "@/app/model/product.ts";
import { extractASIN } from "@/app/utilities/index.ts";


const MAX_URLS_PER_SITEMAP = 50000;

interface UrlEntry {
  loc: string;
  lastmod: string;
  changefreq: string;
  priority: number;
}

function createSitemap(urls: UrlEntry[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `
  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("")}
</urlset>`;
}

function createIndex(sitemaps: string[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map(
    (s) => `
  <sitemap>
    <loc>${s}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
  </sitemap>`
  )
  .join("")}
</sitemapindex>`;
}

async function generateSitemaps() {
  const publicDir = path.join(process.cwd(), "public");
  if (!fs.existsSync(publicDir)) fs.mkdirSync(publicDir, { recursive: true });

  let urls: UrlEntry[] = [];

  // Root URL
  urls.push({
    loc: SITE_URL,
    lastmod: new Date().toISOString(),
    changefreq: "daily",
    priority: 1,
  });

  // Categories + keywords
  const categories = await CategoryModel.getBaseCategories();

  async function collectCategoryUrls(category: any, parents: string[] = [], priority = 0.8) {
    const slugPath = [...parents, category.slug].join("/");
    urls.push({
      loc: `${SITE_URL}/${slugPath}`,
      lastmod: new Date().toISOString(),
      changefreq: "monthly",
      priority,
    });

    const subcategories = await CategoryModel.getSubcategories(category.id);
    if (subcategories.length > 0) {
      for (const sub of subcategories) {
        await collectCategoryUrls(sub, [...parents, category.slug], Math.max(0.5, priority - 0.1));
      }
    } else {
      const keywords = await KeywordModel.getKeywordsByCategoryId(category.id);
      for (const k of keywords) {
        urls.push({
          loc: `${SITE_URL}/${slugPath}/best-${k.slug}`,
          lastmod: new Date().toISOString(),
          changefreq: "monthly",
          priority: 0.5,
        });
      }
    }
  }

  for (const cat of categories) {
    await collectCategoryUrls(cat);
  }

  // Example: products
  const products = await ProductService.getAllUniqueProduct();

  urls.push(
    ...products.map((p: { product_details: any; asin: string }) => {
      const slug = p.asin || extractASIN(p.product_details);
      return {
        loc: `${SITE_URL}/product/${slug}`,
        lastmod: new Date().toISOString(),
        changefreq: "monthly",
        priority: 0.6,
      };
    })
  );

  // Split into chunks of 50k
  const chunks: string[] = [];
  for (let i = 0; i < urls.length; i += MAX_URLS_PER_SITEMAP) {
    const chunk = urls.slice(i, i + MAX_URLS_PER_SITEMAP);
    const fileName = `sitemap-${chunks.length + 1}.xml`;
    const filePath = path.join(publicDir, fileName);
    fs.writeFileSync(filePath, createSitemap(chunk));
    chunks.push(`${SITE_URL}/${fileName}`);
  }

  // Write sitemap index
  const indexPath = path.join(publicDir, "sitemap.xml");
  fs.writeFileSync(indexPath, createIndex(chunks));

  console.log(`✅ Generated ${chunks.length} sitemap(s) with total ${urls.length} URLs`);
}

generateSitemaps().catch((err) => {
  console.error("❌ Failed to generate sitemaps:", err);
  process.exit(1);
});
