import { Category } from "@/app/types";
import SubCategoryListProps from "../../components/catgories/category";
import { CategoryModel } from "@/app/model/category";
import { BreadcrumbParser } from "@/app/utilities";
import { Breadcrumb } from "@/app/components/bread-crumb";
import { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/app/constants";
interface Props {
  params: Promise<{ subcategory: string, category: string }>;
}

export async function generateStaticParams() {
  const result = await CategoryModel.getSlugPathForSubCategories();
  return result.map((category: Category) => {
    return {
      category: category.parent_slug,
      subcategory: category.slug,
    };
  });
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { subcategory: slug } = await params;
  const category = await CategoryModel.getBySlug(slug);

  return {
    title: `${category?.name} | ${SITE_NAME}`,
    description: `Browse top ${category?.name.toLowerCase()} products and reviews on ${SITE_NAME}.`,
    openGraph: {
      title: `${category?.name} Review | ${SITE_NAME}`,
      description: `Browse top  ${category?.name.toLowerCase()} products and reviews on ${SITE_NAME}..`,
      url: `${SITE_URL}/${slug}`,
      images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: category?.name }],
    },
  };
}
export default async function Page({
  params,
}: {
  params: Promise<{ subcategory: string, category: string }>;
}) {
  const { category: parent, subcategory: slug } = await params;
  const category = await CategoryModel.getBySlug(slug);
  const categoryTree = await CategoryModel.getBreadCrumbs(category!.id)
  const postData = await CategoryModel.getSubcategories(category!.id);
  const breadcrumbItems = BreadcrumbParser({ data: categoryTree, selectedItem: category!.id })
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category?.name,
    url: `${SITE_URL}/${parent}/${slug}`,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: breadcrumbItems[0].label,
          item: `${SITE_URL}/${breadcrumbItems[0].href || ''}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: category?.name,
          item: `${SITE_URL}/${parent}/${slug}`,
        },
      ],
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: postData.map((sub, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: sub.name,
        url: `${SITE_URL}/${parent}/${slug}/${sub.slug}`,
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
              <div className="row">
                <SubCategoryListProps slugName={`${parent}/${slug}`} categories={postData} />
              </div>
            </div>
          </div>
        </main>
        <footer></footer>
      </div>
    </>
  );
}
