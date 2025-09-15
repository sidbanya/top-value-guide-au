export interface Category {
  id: number;
  name: string;
  description: string,
  slug: string,
  image_url: string
  parent_id?: number | null;
  parent_slug?: string | null;
  grandparent_slug?: string | null;
  leaf_slug?: string | null;
}


export interface Keywords {
  id: number;
  keyword: string;
  description: string,
  category: number;
  slug: string;
  grandparent_slug?: string | null;
  parent_slug?: string | null;
  category_slug?: string | null;
  keyword_slug?: string | null;
  title?: string; // Optional, used in some contexts
  description_short?: string; // Optional, used in some contexts
  description_long?: string; // Optional, used in some contexts
}

export interface Product {
  _id: string; // MongoDB ObjectId as string
  productId: string;
  snapshotId: string;
  title: string;
  seller_name: string | null;
  brand: string | null;
  description: string | null;
  description_html?: string;
  initial_price: number | null;
  final_price: number | null;
  final_price_high?: number | null;
  currency: string;
  availability: string | null;
  reviews_count: number;
  rating: number;
  bought_past_month?: number | null;
  asin: string;
  parent_asin?: string;
  buybox_seller?: string;
  number_of_sellers?: number;
  fba_sellers_count?: number;
  fbm_sellers_count?: number;
  root_bs_rank?: number;
  bs_rank?: number;
  root_bs_category?: string;
  bs_category?: string;
  answered_questions?: number;
  domain?: string;
  url?: string;
  image_url?: string;
  images?: string[];
  images_count?: number;
  publisher_images?: string[];
  video?: boolean;
  video_count?: number;
  coupon?: {
    discount_value: number | null;
    discount_unit: string | null;
  } | null;
  climate_pledge_friendly?: boolean;
  plus_content?: boolean;
  badge?: string | null;
  item_weight?: string | null;
  product_dimensions?: string | null;
  model_number?: string | null;
  manufacturer?: string | null;
  department?: string | null;
  upc?: string | null;
  country_of_origin?: string | null;
  date_first_available?: string | null;
  sponsered?: boolean;
  is_amazon_as_seller?: boolean;
  discount?: string | null;

  categories: string[];
  categories_with_urls?: {
    category_name: string;
    url: string;
  }[];

  features?: string[];
  variations?: {
    name: string;
    asin: string;
    price: number | null;
    currency: string | null;
    unit: string | null;
    unit_price: number | null;
  }[];

  delivery?: string[];

  buybox_prices?: {
    final_price: number | null;
    initial_price: number | null;
    discount: string | null;
  };

  other_sellers_prices?: {
    price: number;
    price_per_unit: number | null;
    unit: string | null;
    delivery: string | null;
    seller_name: string;
    seller_url: string | null;
    seller_rating: number | null;
    ships_from: string | null;
  }[];

  prices_breakdown?: {
    typical_price: number | null;
    list_price: number | null;
    deal_type: string | null;
  };

  unit_price?: {
    unit: string | null;
    price: number | null;
  };

  measurement?: {
    unit_num: number | null;
    unit_type: string | null;
  };

  product_rating_object?: {
    one_star: number;
    two_star: number;
    three_star: number;
    four_star: number;
    five_star: number;
  };

  sustainability_features?: any; // type unknown

  product_details?: {
    type: string;
    value: string;
  }[];

  top_review?: string | null;

  input?: {
    url: string;
  };

  discovery_input?: {
    keywords: string;
    domain: string;
  };

  timestamp?: string;
  insertedAt?: string;
}

export type SortType =
  | "score"
  | "popularity"
  | "rating"
  | "discount"
  | "price_low"
  | "newest";

export interface ProductWithInsights extends Product {
  badgesApplied: string[];
  insightsScore: number;
}