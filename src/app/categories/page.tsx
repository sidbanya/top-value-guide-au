import { Metadata } from "next";
import { Breadcrumb } from "../components/bread-crumb";
import { CategoryList } from "../components/catgories/category-list";
import { CategoryModel } from "../model/category";
import { Category } from "../types";
import { sortCategoriesByOrder } from "../utilities";
import { SITE_NAME, SITE_URL } from "../constants";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: `All Categories | ${SITE_NAME}`,
    description:
      `Explore all product categories at ${SITE_NAME}. Find top Amazon products, expert reviews, and buying guides for electronics, home, fashion, and more.`,
    openGraph: {
      title: `All Categories | ${SITE_NAME}`,
      description:
        `Explore all product categories at ${SITE_NAME}. Find top Amazon products, expert reviews, and buying guides for electronics, home, fashion, and more.`,
      url: `${SITE_URL}/categories`,
      type: "website",
    },
  };
}

export default async function Page() {
  const breadcrumbItems = [
    { label: "Categories" }, // Active item (no href)
  ];
  const categories: Category[] = await CategoryModel.getBaseCategories();
  const sortedCategories = sortCategoriesByOrder(categories);
  const hasPart = await Promise.all(
    sortedCategories.map(async (cat) => {
      const subCategoryList: Category[] = await CategoryModel.getSubcategories(cat.id);

      return {
          "@type": "ItemList",
          name: cat.name,
          url: `${SITE_URL}/${cat.slug}`,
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
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_URL}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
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
        <Breadcrumb items={breadcrumbItems} />
        <CategoryList categories={sortedCategories} />
      </main>
    </div>
    </>
  );
}
