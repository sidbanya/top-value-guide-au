import ProductHeader from "@/app/components/product-header";
import { ProductService } from "@/app/model/product";
import { extractASIN } from "@/app/utilities";
import { calculateRatingPercentages } from "@/app/utilities/rank-calc";
import ReviewCard from "@/app/components/review-card";
import SpecCard from "@/app/components/spec-card";
import { extractImageName } from "@/app/utilities/extract-image-name";
import { Metadata } from "next";
import { Disclosure } from "@/app/components/disclosure";
import { SITE_NAME, SITE_URL } from "@/app/constants";

export async function generateStaticParams() {
    const result = await ProductService.getAllUniqueProduct();
    return result.map((product: any) => {
        return {
            slug: product.asin || extractASIN(product.product_details),
        };
    });
}


export async function generateMetadata({ params }: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const slug = (await params).slug;
    const product = await ProductService.getProductByASIN(slug);
    const plainProducts = product.toObject();
    const image = extractImageName(plainProducts.image_url!);
    return {
        title: `${plainProducts.title} Review | ${SITE_NAME}`,
        description: `Detailed review and analysis of ${plainProducts.title}. See pros, cons, features, and where to buy.`,
        openGraph: {
            title: `${plainProducts.title} Review | ${SITE_NAME}`,
            description: `Detailed review and analysis of ${plainProducts.title}.`,
            url: `${SITE_URL}/product/${slug}`,
            images: [{ url: `${SITE_URL}/img/${image}`, width: 1200, height: 630, alt: plainProducts.title }],
        },
    };
}


export default async function Page({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const slug = (await params).slug;
    const product = await ProductService.getProductByASIN(slug);
    if (!product) {
        return <div>Product not found</div>;
    }
    const plainProducts = product.toObject();
    const trendingBadge = plainProducts.bought_past_month ? `🔥 ${plainProducts.bought_past_month}+ bought this month` : undefined;
    const reviewPercentage = calculateRatingPercentages(plainProducts.product_rating_object, plainProducts.reviews_count);
    const image = extractImageName(plainProducts.image_url!);
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Product",
        name: plainProducts.title,
        image: plainProducts.images, // array of images
        description: plainProducts.enrichment.features.rewritten,
        brand: {
            "@type": "Brand",
            name: product.brand,
        },
        review: {
            "@type": "Review",
            author: {
                "@type": "Person",
                name: `${SITE_NAME} Review Team`,
            },
            datePublished: new Date().toISOString(),
            reviewBody: plainProducts.enrichment.sentiment.summary,
            reviewRating: {
                "@type": "Rating",
                ratingValue: plainProducts.rating,
                bestRating: "5",
            },
        },
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: plainProducts.avgRating,
            reviewCount: reviewPercentage.total_reviews,
        },
        offers: {
            "@type": "Offer",
            url: plainProducts.url,
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            seller: {
                "@type": "Organization",
                name: "Amazon",
            },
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


                    <div className="container">
                        <Disclosure />
                        <ProductHeader
                            features={plainProducts.enrichment.features.rewritten}
                            imageUrl={`/img/${image}`}
                            altText={plainProducts.title}
                            url={plainProducts.url}
                            title={plainProducts.title}
                            trendingBadge={trendingBadge}
                            rankBadge={
                                plainProducts.bs_rank &&
                                Array.isArray(plainProducts.categories_with_urls) &&
                                plainProducts.categories_with_urls.length > 0
                                    ? `#${plainProducts.bs_rank} in ${plainProducts.categories_with_urls[plainProducts.categories_with_urls.length - 1]?.category_name}`
                                    : undefined
                            }
                        />
                        <ReviewCard review={reviewPercentage} rating={plainProducts.rating} topReview={plainProducts.enrichment.sentiment.summary || plainProducts.top_review} />
                        {plainProducts.product_details && Object.keys(plainProducts.product_details).length > 0 && (
                            <SpecCard product_details={plainProducts.product_details} />
                        )}
                    </div>

                </main>
                <footer></footer>
            </div>
        </>
    );
}
