import productData from "../fixture/product.json" with { type: "json" }; // Ensure products.json is inside public/data

import mongoose from "mongoose";

const MONGODB_URI = 'mongodb://admin:root@localhost:27017/shoppers-lens?authSource=admin';

if (!MONGODB_URI) {
  throw new Error("Please define MONGODB_URI in .env.local");
}

let cached = global.mongoose || { conn: null, promise: null };

async function dbConnect() {
  if (cached.conn) return cached.conn;
  
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    }).then((mongoose) => mongoose);
  }

  cached.conn = await cached.promise;
  return cached.conn;
}
const ProductSchema = new mongoose.Schema({
  pos: Number,
  url: String,
  asin: String,
  price: Number,
  title: String,
  rating: Number,
  currency: String,
  is_prime: Boolean,
  url_image: String,
  best_seller: Boolean,
  sales_volume: String,
  reviews_count: Number,
  is_amazons_choice: Boolean,
  price_strikethrough: Number,
});
var Product = new mongoose.model("Product", ProductSchema);
async function insertProducts() {
  await dbConnect();
  await Product.deleteMany({}); // Clear existing data (optional)
  await Product.insertMany(productData.results);
  console.log("✅ Products inserted successfully");
  process.exit();
}

insertProducts().catch((err) => {
  console.error(err);
  process.exit(1);
});
