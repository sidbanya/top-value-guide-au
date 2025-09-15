import { Product, ProductWithInsights, SortType } from "../types";


export function generateProductInsights(
  products: Product[],
  sortBy: SortType = "score"
): ProductWithInsights[] {
  const now = new Date();

  const scored = products.map((product) => {
    const badges: string[] = [];
    let score = 0;

    // 📌 Highly Rated
    if (product.rating >= 4.5) {
      badges.push("Highly Rated");
      score += 20;
    }

    // 📌 Popular
    if (product.reviews_count > 1000) {
      badges.push("Popular");
      score += 20;
    }

    // 📌 Best Seller
    if (product.root_bs_rank && product.root_bs_rank < 5000) {
      badges.push("Best Seller");
      score += 15;
    }

    // 📌 Good Discount
    if (product.discount) {
      const discountNum = parseInt(product.discount.replace(/[^0-9]/g, ""), 10);
      if (discountNum >= 15) {
        badges.push("Deal");
        score += 10;
      }
    }

    // 📌 Sold by Amazon
    if (product.is_amazon_as_seller) {
      badges.push("Sold by Amazon");
      score += 10;
    }

    // 📌 Climate Pledge
    if (product.climate_pledge_friendly) {
      badges.push("Eco Friendly");
      score += 10;
    }

    // 📌 Coupon
    if (product.coupon) {
      badges.push("Coupon Available");
      score += 5;
    }

    // 📌 Rich Media
    if ((product.video_count || 0) > 0) {
      badges.push("Video Demo");
      score += 5;
    }
    if ((product.images_count || 0) > 5) {
      score += 5;
    }

    // 📌 Plus Content
    if (product.plus_content) {
      badges.push("Editor's Choice");
      score += 10;
    }

    // 📌 Fresh Arrival
    if (product.date_first_available) {
      const firstAvailable = new Date(product.date_first_available);
      const diffMonths = (now.getTime() - firstAvailable.getTime()) / (1000 * 60 * 60 * 24 * 30);
      if (diffMonths < 6) {
        badges.push("New Arrival");
        score += 5;
      }
    }

    // 📌 Bought past month
    if (product.bought_past_month && product.bought_past_month > 500) {
      score += 10;
    }

    return {
      ...product,
      badgesApplied: badges,
      insightsScore: Math.min(score, 100),
    };
  });

  // 📌 Sort
  const sorted = scored.sort((a, b) => {
    switch (sortBy) {
      case "score":
        return b.insightsScore - a.insightsScore;
      case "popularity":
        return (b.reviews_count || 0) - (a.reviews_count || 0);
      case "rating":
        return b.rating - a.rating;
      case "discount":
        const aDisc = parseInt(a.discount?.replace(/[^0-9]/g, "") || "0", 10);
        const bDisc = parseInt(b.discount?.replace(/[^0-9]/g, "") || "0", 10);
        return bDisc - aDisc;
      case "price_low":
        return (a.final_price ?? Number.MAX_VALUE) - (b.final_price ?? Number.MAX_VALUE);
      case "newest":
        return new Date(b.date_first_available || "").getTime() - new Date(a.date_first_available || "").getTime();
      default:
        return 0;
    }
  });

  return sorted;
}

export function deduplicateProducts(products: Product[]): Product[] {
  const seen = new Map<string, Product>();

  for (const product of products) {
    if (!seen.has(product.asin)) {
      seen.set(product.asin, product);
    }
  }

  return Array.from(seen.values());
}