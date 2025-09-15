import { Keywords } from "@/app/types";
import { CategoryModel } from "@/app/model/category";
import { BreadcrumbParser } from "@/app/utilities";
import { Breadcrumb } from "@/app/components/bread-crumb";
import { KeywordModel } from "@/app/model/keyword";
import dbConnect from "../../../../lib/db-connect";
import Product from "../../../../model/product";
import ProductList from '@/app/components/product';
import ReviewHeader from "@/app/components/review-header";
import { deduplicateProducts, generateProductInsights } from "@/app/utilities/rank-builder";
import { Metadata } from "next";
import { extractImageName } from "@/app/utilities/extract-image-name";
import { Disclosure } from "@/app/components/disclosure";
import { SITE_NAME, SITE_URL } from "@/app/constants";

export async function generateStaticParams() {

    const result = await KeywordModel.getKeywords();
    if (!result) {
        return [];
    }
    return result.map((keywords: Keywords) => {
        const data = {
            category: keywords.grandparent_slug || keywords.parent_slug,
            subcategory: keywords.parent_slug,
            reviewListing: keywords.category_slug,
            review: `best-${keywords.keyword_slug?.toLowerCase().split(' ').join('-')}`,
        };
        return data;
    });
}

export async function generateMetadata({ params }: {
    params: Promise<{ review: string, category: string, subcategory: string, reviewListing: string }>;
}): Promise<Metadata> {
    const param = await params;
    const slug = param.review.replace('best-', '');
    const keyword = await KeywordModel.getKeywordBySlug(slug);

    return {
        title: `Best ${keyword?.keyword} | ${SITE_NAME}`,
        description: `Read expert reviews and comparisons of the best ${keyword?.keyword.toLowerCase()} available online. Find your perfect choice with ${SITE_NAME}.`,
        openGraph: {
            title: `Best ${keyword?.keyword} | ${SITE_NAME}`,
            description: `Read expert reviews and comparisons of the best ${keyword?.keyword.toLowerCase()} available online. `,
            url: `${SITE_URL}/product/${slug}`,
            images: [{ url: `${SITE_URL}/og-image.jpg`, width: 1200, height: 630, alt: keyword?.keyword }],
        },
    };
}

export default async function Page({
    params,
}: {
    params: Promise<{ review: string, category: string, subcategory: string, reviewListing: string }>;
}) {
    await dbConnect();
    const param = await params;
    const slug = param.review.replace('best-', '');
    const keyword = await KeywordModel.getKeywordBySlug(slug);
    const categoryTree = await CategoryModel.getBreadCrumbs(keyword!.category);
    const breadcrumbItems = BreadcrumbParser({ data: categoryTree })
    const products = await Product.find({ productId: keyword!.id });
    const plainProducts = products.map(products => products.toObject());
    const productWithInsights = generateProductInsights(deduplicateProducts(plainProducts), 'score');

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: keyword?.title,
        url: `${SITE_URL}/${param.category}/${param.subcategory}/${param.reviewListing}/${param.review}`,
        breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [{
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: `${SITE_URL}`,
            },
            ...breadcrumbItems.map((crumb, index) => ({
                "@type": "ListItem",
                position: index + 2,
                name: crumb.label,
                item: `${SITE_URL}${crumb.href || ''}`,
            })),
            {
                "@type": "ListItem",
                position: 5,
                name: keyword?.keyword,
                item: `${SITE_URL}/${param.category}/${param.subcategory}/${param.reviewListing}/${param.review}`,
            },
            ],
        },
        itemListElement: productWithInsights.map((product, index) => {
            const image = extractImageName(product.image_url!);

            return {
                "@type": "Product",
                position: index + 1,
                name: product.title,
                image: `${SITE_URL}/img/${image}`,
                description: product.description,
                brand: {
                    "@type": "Brand",
                    name: product.brand,
                },
                review: {
                    "@type": "Review",
                    reviewBody: product.top_review,
                    author: {
                        "@type": "Organization",
                        name: SITE_NAME,
                    },
                    reviewRating: {
                        "@type": "Rating",
                        ratingValue: product.rating,
                        bestRating: "5",
                    },
                },
                offers: {
                    "@type": "Offer",
                    url: product.url,
                    priceCurrency: "USD",
                    availability: "https://schema.org/InStock",
                    seller: {
                        "@type": "Organization",
                        name: "Amazon",
                    },
                },
            }
        }),
    };
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />
            <div>
                <main>
                    <Breadcrumb items={[...breadcrumbItems, { label: param.review.split('-').join(' '), }]} />


                    <div className="section">
                        <div className="container">
                            <ReviewHeader
                                header={keyword?.title || ''}
                                description={keyword?.description_short || ''}
                                reasontext={keyword?.description_long || ''}
                            />

                            <div className="row mt-5 pt-5">
                            <Disclosure />

                                <ProductList products={productWithInsights} />

                            </div>
                        </div>
                    </div>
                </main>
                <footer></footer>
            </div>
        </>
    );
}
