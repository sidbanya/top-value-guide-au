import { SITE_NAME, SITE_URL } from "@/app/constants";
import Head from "next/head";

export default function SeoHome() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": SITE_NAME,
    "url": SITE_URL,
    "description":
      `${SITE_NAME} helps you compare Amazon products with in-depth reviews, buying guides, and top recommendations across electronics, home, fashion, and more.`,
    "publisher": {
      "@type": "Organization",
      "name": SITE_NAME,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/logo.png`
      }
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <Head>
      {/* Use unique keys so Next.js replaces previous ones */}
      <title key="title">{SITE_NAME} - Unbiased Amazon Product Reviews & Smart Shopping Guides</title>
      <meta
        key="description"
        name="description"
        content={`${SITE_NAME} helps you compare Amazon products with in-depth reviews, buying guides, and top recommendations across electronics, home, fashion, and more.`}
      />
      <meta
        key="keywords"
        name="keywords"
        content={`Amazon product reviews, best Amazon products, unbiased reviews, shopping guides, electronics reviews, home appliance reviews, tech product comparisons, ${SITE_NAME}`}
      />
      <meta key="og:title" property="og:title" content={`${SITE_NAME} - Unbiased Amazon Product Reviews & Smart Shopping Guides`} />
      <meta
        key="og:description"
        property="og:description"
        content={`Discover the best Amazon products with ${SITE_NAME}. Compare categories, read unbiased reviews, and shop smarter.`}
      />
      <meta key="og:url" property="og:url" content={SITE_URL} />
      <meta key="og:type" property="og:type" content="website" />
      <meta key="og:image" property="og:image" content={`${SITE_URL}/og-image.jpg`} />
      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={`${SITE_NAME} - Unbiased Amazon Product Reviews & Smart Shopping Guides`} />
      <meta
        key="twitter:description"
        name="twitter:description"
        content={`Discover the best Amazon products with ${SITE_NAME}. Compare categories, read unbiased reviews, and shop smarter.`}
      />
      <meta key="twitter:image" name="twitter:image" content={`${SITE_URL}/og-image.jpg`} />
      <link key="icon" rel="icon" href="/favicon.ico" />
      <script
        key="ldjson"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Head>
  );
}
