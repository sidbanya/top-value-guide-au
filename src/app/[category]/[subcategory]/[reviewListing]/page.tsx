
import { Category } from "@/app/types";
import { CategoryModel } from "@/app/model/category";
import { BreadcrumbParser } from "@/app/utilities";
import { Breadcrumb } from "@/app/components/bread-crumb";
import { KeywordModel } from "@/app/model/keyword";
import KeywordListById from "@/app/components/catgories/keyword-list";
import { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/app/constants";

export async function generateStaticParams() {
    const result = await CategoryModel.getSlugPathForLeafCategories();
    return result.map((category: Category) => {
        return {
            category: category.grandparent_slug,
            subcategory: category.parent_slug,
            reviewListing: category.leaf_slug,
        };
    });
}

export async function generateMetadata({ params }: { params: Promise<{ category: string, subcategory: string, reviewListing: string }>; }): Promise<Metadata> {
    const { category: parent, subcategory: slug, reviewListing } = (await params);
    const category = await CategoryModel.getBySlug(reviewListing);

    return {
        title: `${category?.name} | ${SITE_NAME}`,
        description: `Discover the best ${category?.name.toLowerCase()} including reviews, comparisons, and guides on ${SITE_NAME}.`,
        openGraph: {
            title: `${category?.name} Review | ${SITE_NAME}`,
            description: `Discover the best ${category?.name.toLowerCase()} including reviews, comparisons, and guides on ${SITE_NAME}.`,
            url: `${SITE_URL}/category/${parent}/${slug}/${reviewListing}`,
            images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: category?.name }],
        },
    };
}

export default async function Page({
    params,
}: {
    params: Promise<{ category: string, subcategory: string, reviewListing: string }>;
}) {
    const { category: parent, subcategory: slug, reviewListing } = (await params);
    const category = await CategoryModel.getBySlug(reviewListing);
    const categoryTree = await CategoryModel.getBreadCrumbs(category!.id)
    const breadcrumbItems = BreadcrumbParser({ data: categoryTree, selectedItem: category!.id })
    const keywords = await KeywordModel.getKeywordsByCategoryId(category!.id);
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: category?.name,
        url: `${SITE_URL}/category/${parent}/${slug}/${reviewListing}`,
        breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
                {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: `${SITE_URL}`,
                },
                ...breadcrumbItems.slice(0, 2).map((crumb, index) => ({
                    "@type": "ListItem",
                    position: index + 2,
                    name: crumb.label,
                    item: `${SITE_URL}/${crumb.href || ''}`,
                })),
                {
                    "@type": "ListItem",
                    position: 4,
                    name: category?.name,
                    item: `${SITE_URL}/${parent}/${slug}/${reviewListing}`,
                },
            ],
        },
        mainEntity: {
            "@type": "ItemList",
            itemListElement: keywords.map((sub, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: sub.keyword,
                url: `${SITE_URL}/${parent}/${slug}/${reviewListing}/${sub.slug}`,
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
                            <div className="row">
                                <KeywordListById slugName={`${parent}/${slug}/${reviewListing}`} Keywords={keywords} />
                            </div>
                        </div>
                    </div>
                </main>
                <footer></footer>
            </div>
        </>
    );
}
