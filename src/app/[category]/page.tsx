import { Category } from "@/app/types";
import SubCategoryListProps from "../components/catgories/category";
import { CategoryModel } from "@/app/model/category";
import { Breadcrumb } from "@/app/components/bread-crumb";
import { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "../constants";

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const result = await CategoryModel.getSlugPathForMainCategories();
  return result.map((category: Category) => {
    return {
      category: category.slug,
    };
  });
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).category;
  const category = await CategoryModel.getBySlug(slug);
  return {
    title: `${category?.name} | ${SITE_NAME}`,
    description: `Browse top ${category?.name.toLowerCase()} products and reviews on ${SITE_NAME}.`,
    openGraph: {
            title: `${category?.name} Review | ${SITE_NAME}`,
            description: `Browse top  ${category?.name.toLowerCase()} products and reviews on ${SITE_NAME}.`,
            url: `/${slug}`,
            images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: category?.name }],
        },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const slug = (await params).category;
  const category = await CategoryModel.getBySlug(slug);
  const postData = await CategoryModel.getSubcategories(category!.id);
  const breadcrumbItems = [
    { label: category?.name || '' }
    // Active item (no href)
  ];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category?.name,
    url: `${SITE_URL}/${category?.slug}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE_URL}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: category?.name,
          item: `${SITE_URL}/${category?.slug}`,
        },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: postData.map((sub, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: sub.name,
        url: `${SITE_URL}/${category?.slug}/${sub.slug}`,
      })),
    },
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
          <div className="section">
            <div className="container">
              <div className="row"><div className="col-12"><p>{category?.description}</p></div></div>
              <SubCategoryListProps categories={postData} slugName={slug} />
            </div>
          </div>
        </main>
        <footer></footer>
      </div>
    </>
  );
}
