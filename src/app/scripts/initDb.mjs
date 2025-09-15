// import { query } from '../lib/db.ts/index.js';

// async function initDb() {
//   // Create tables
//   await query(`
//     CREATE TABLE IF NOT EXISTS categories (
//       id SERIAL PRIMARY KEY,
//       name VARCHAR(255) NOT NULL,
//       slug VARCHAR(255) NOT NULL UNIQUE,
//       description TEXT,
//       parent_id INTEGER REFERENCES categories(id),
//       image_url TEXT,
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     );

//     CREATE TABLE IF NOT EXISTS products (
//       id SERIAL PRIMARY KEY,
//       name VARCHAR(255) NOT NULL,
//       slug VARCHAR(255) NOT NULL UNIQUE,
//       description TEXT,
//       price DECIMAL(10, 2) NOT NULL,
//       category_id INTEGER NOT NULL REFERENCES categories(id),
//       stock_quantity INTEGER NOT NULL,
//       image_url TEXT,
//       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//       updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
//     );
//   `);

//   // Insert sample data
//   await query(`
//   INSERT INTO categories (name, slug, description, image_url) VALUES
//   ('Appliances', 'appliances', 'Wide range of home and kitchen appliances.', 'appliances.jpg'),
//   ('Arts, Crafts & Sewing', 'arts_crafts_sewing', 'Supplies and tools for crafting and sewing.', 'arts_crafts_sewing.jpg'),
//   ('Automotive', 'automotive', 'Parts and accessories for your vehicle.', 'automotive.jpg'),
//   ('Baby Products', 'baby_products', 'Essential items for babies and toddlers.', 'baby_products.jpg'),
//   ('Beauty & Personal Care', 'beauty_personal_care', 'Products for beauty and personal grooming.', 'beauty_personal_care.jpg'),
//   ('Books', 'books', 'A collection of books across all genres.', 'books.jpg'),
//   ('CDs & Vinyl', 'cds_vinyl', 'Music collections in CDs and vinyl format.', 'cds_vinyl.jpg'),
//   ('Cell Phones & Accessories', 'cell_phones_accessories', 'Mobile devices and accessories.', 'cell_phones_accessories.jpg'),
//   ('Clothing, Shoes & Jewelry', 'clothing_shoes_jewelry', 'Fashion items including clothing, shoes, and jewelry.', 'clothing_shoes_jewelry.jpg'),
//   ('Electronics', 'electronics', 'Electronics for home, office, and personal use.', 'electronics.jpg'),
//   ('Grocery & Gourmet Food', 'grocery_gourmet_food', 'Groceries and gourmet food items.', 'grocery_gourmet_food.jpg'),
//   ('Health & Household', 'health_household', 'Health, wellness, and household products.', 'health_household.jpg'),
//   ('Home & Kitchen', 'home_kitchen', 'Furniture and decor for home and kitchen.', 'home_kitchen.jpg'),
//   ('Industrial & Scientific', 'industrial_scientific', 'Industrial equipment and scientific tools.', 'industrial_scientific.jpg'),
//   ('Movies & TV', 'movies_tv', 'Films and TV shows on DVD, Blu-ray, and streaming.', 'movies_tv.jpg'),
//   ('Musical Instruments', 'musical_instruments', 'Instruments and accessories for musicians.', 'musical_instruments.jpg'),
//   ('Office Products', 'office_products', 'Office supplies and productivity tools.', 'office_products.jpg'),
//   ('Patio, Lawn & Garden', 'patio_lawn_garden', 'Outdoor furniture and garden supplies.', 'patio_lawn_garden.jpg'),
//   ('Pet Supplies', 'pet_supplies', 'Supplies and accessories for pets.', 'pet_supplies.jpg'),
//   ('Sports & Outdoors', 'sports_outdoors', 'Sports gear and outdoor adventure equipment.', 'sports_outdoors.jpg'),
//   ('Tools & Home Improvement', 'tools_home_improvement', 'Tools and supplies for home improvement projects.', 'tools_home_improvement.jpg'),
//   ('Toys & Games', 'toys_games', 'Toys, games, and activities for all ages.', 'toys_games.jpg'),
//   ('Video Games', 'video_games', 'Consoles, games, and accessories for gamers.', 'video_games.jpg');


//     INSERT INTO products (name, slug, description, price, category_id, stock_quantity) VALUES
//     ('Smartphone', 'smartphone', 'Latest model smartphone', 699.99, (SELECT id FROM categories WHERE slug = 'electronics'), 100),
//     ('Laptop', 'laptop', 'High-performance laptop', 1299.99, (SELECT id FROM categories WHERE slug = 'electronics'), 50),
//     ('Science Fiction Novel', 'science-fiction-novel', 'Bestselling sci-fi novel', 14.99, (SELECT id FROM categories WHERE slug = 'books'), 200)
//     ON CONFLICT (slug) DO NOTHING;
//   `);

//   console.log('Database initialized with sample data');
// }

// initDb().catch(console.error);