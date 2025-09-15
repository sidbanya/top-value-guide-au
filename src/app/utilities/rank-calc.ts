interface ProductRating {
  one_star: number;
  two_star: number;
  three_star: number;
  four_star: number;
  five_star: number;
}

interface RatingPercentages {
  one_star: number;
  two_star: number;
  three_star: number;
  four_star: number;
  five_star: number;
  total_reviews: number;
}

function calculateRatingPercentages(productRating: ProductRating, reviewCount?: number): RatingPercentages {
  // Calculate total reviews
  const totalReviews = productRating.one_star +
    productRating.two_star +
    productRating.three_star +
    productRating.four_star +
    productRating.five_star;

  // Handle edge case where there are no reviews
  if (totalReviews === 0) {
    return {
      one_star: 0,
      two_star: 0,
      three_star: 0,
      four_star: 0,
      five_star: 0,
      total_reviews: reviewCount || 0
    };
  }

  // Calculate percentages and round to 2 decimal places
  return {
    one_star: Math.round(((productRating.one_star / totalReviews) * 100 * 100) / 100),
    two_star: Math.round(((productRating.two_star / totalReviews) * 100 * 100) / 100),
    three_star: Math.round(((productRating.three_star / totalReviews) * 100 * 100) / 100),
    four_star: Math.round(((productRating.four_star / totalReviews) * 100 * 100) / 100),
    five_star: Math.round(((productRating.five_star / totalReviews) * 100 * 100) / 100),
    total_reviews: totalReviews
  };
}

export { calculateRatingPercentages };
export type { ProductRating, RatingPercentages };
