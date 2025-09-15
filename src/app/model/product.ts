import mongoose from "mongoose";
import dbConnect from "../lib/db-connect";

const ProductSchema = new mongoose.Schema({
  productId: { type: String, required: true }, // CSV id you link it with
  snapshotId: { type: String, required: true }, // Bright Data snapshot ID

  title: String,
  seller_name: String,
  brand: String,
  description: String,
  currency: String,
  reviews_count: Number,
  categories: [String],
  parent_asin: String,
  asin: String,
  number_of_sellers: Number,
  root_bs_rank: Number,
  answered_questions: Number,
  domain: String,
  images_count: Number,
  url: String,
  video_count: Number,
  image_url: String,
  rating: Number,
  seller_id: String,
  department: String,
  plus_content: Boolean,
  video: Boolean,
  top_review: String,
  final_price_high: Number,

  format: [
    {
      name: String,
      price: Number,
      url: String,
    },
  ],

  is_available: Boolean,
  root_bs_category: String,
  bs_category: String,
  bs_rank: Number,
  badge: String,
  images: [String],
  country_of_origin: String,

  product_details: [
    {
      type: {
        type: String,
      },
      value: mongoose.Schema.Types.Mixed,
    },
  ],

  prices_breakdown: {
    typical_price: Number,
    list_price: Number,
    deal_type: String,
  },

  unit_price: {
    unit: String,
    price: Number,
  },

  other_sellers_prices: mongoose.Schema.Types.Mixed,

  measurement: {
    unit_num: mongoose.Schema.Types.Mixed,
    unit_type: mongoose.Schema.Types.Mixed,
  },

  product_rating_object: {
    one_star: Number,
    two_star: Number,
    three_star: Number,
    four_star: Number,
    five_star: Number,
  },

  sustainability_features: mongoose.Schema.Types.Mixed,
  climate_pledge_friendly: Boolean,

  coupon: {
    discount_value: mongoose.Schema.Types.Mixed,
    discount_unit: mongoose.Schema.Types.Mixed,
  },

  categories_with_urls: [
    {
      category_name: String,
      url: String,
    },
  ],

  description_html: String,
  sponsered: Boolean,
  fba_sellers_count: Number,
  fbm_sellers_count: Number,
  is_amazon_as_seller: Boolean,
  publisher_images: [String],

  timestamp: Date,

  input: {
    url: String,
  },

  discovery_input: {
    keywords: String,
    domain: String,
  },

  insertedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);

export class ProductService{

static async  getProductByKeyword(productId: number): Promise< any[] > {
  await dbConnect();
  const filter = {productId: productId};
  
  const products = await mongoose.models.Product.find(filter);
  return products;
}

static async getProductByASIN(asin: string): Promise<any> {
  await dbConnect();
  const product = await mongoose.models.Product.findOne({ asin: asin });
  return product;
}

static async getAllUniqueProduct(): Promise<any> {
  await dbConnect();
  const products = await mongoose.models.Product.aggregate([
    { $group: { _id: "$asin", doc: { $first: "$$ROOT" } } },
    { $replaceRoot: { newRoot: "$doc" } }
  ]);
  return products;
}

}