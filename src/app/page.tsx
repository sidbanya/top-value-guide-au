import { CategoryList } from './components/catgories/category-list'
import Information from "./components/information";
import { Hero } from "./components/hero";
import SeoHome from "./components/seo/home-page";
import { Metadata } from "next";
import { Category } from './types';
import { CategoryModel } from './model/category';
import { sortCategoriesByOrder } from './utilities';
import { SITE_NAME, SITE_URL } from './constants';

export const metadata: Metadata = {
  title: `${SITE_NAME} | Amazon Product Reviews & Comparisons`,
  description:
    `${SITE_NAME} helps you find the best Amazon products with unbiased reviews, detailed comparisons, and expert buying guides across all categories.`,
  keywords:
    `Amazon product reviews, best Amazon products, product comparisons, buying guides, ${SITE_NAME}`,
  openGraph: {
    title: `${SITE_NAME} | Amazon Product Reviews & Comparisons`,
    description:
      `${SITE_NAME} helps you find the best Amazon products with unbiased reviews, detailed comparisons, and expert buying guides across all categories.`,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_URL}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} - Amazon Product Reviews`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Amazon Product Reviews & Comparisons`,
    description:
      "Find the best Amazon products with unbiased reviews, detailed comparisons, and expert buying guides.",
    images: [`${SITE_URL}/og-image.jpg`],
  },
};

export default async function Home() {
  const categories: Category[] = await CategoryModel.getBaseCategories();
  const sortedCategories = sortCategoriesByOrder(categories);
  const hasPart = await Promise.all(
    sortedCategories.map(async (cat) => {
      const subCategoryList: Category[] = await CategoryModel.getSubcategories(cat.id);

      return {
        "@type": "ItemList",
        name: cat.name,
        url: `${SITE_URL}/${cat.slug}`, // View All link
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${SITE_URL}/${cat.slug}`, // Reinforces category hub
        },
        itemListElement: subCategoryList.slice(0, 3).map((child, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: child.name,
          url: `${SITE_URL}/${child.slug}`,
        })),
      };
    }),
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    hasPart,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div>
        <main>
          <Hero />
          <CategoryList categories={sortedCategories} />
          <Information />
        </main>
      </div>
      <SeoHome />
    </>
  );
}
