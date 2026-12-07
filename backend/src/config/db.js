const { Pool } = require("pg");
const dotenv = require("dotenv");
dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST || "postgres",
  port: parseInt(process.env.DB_PORT || "5432", 10),
  user: process.env.DB_USER || "zyntra_user",
  password: process.env.DB_PASSWORD || "zyntra_secure_pass123",
  database: process.env.DB_NAME || "zyntra_db",
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

let isPostgresAvailable = false;

// Test connection and auto-initialize tables if PostgreSQL is live (skip during unit tests)
if (process.env.NODE_ENV !== "test") {
  pool.connect((err, client, release) => {
    if (err) {
      console.warn("⚠️ [PostgreSQL] Not connected or offline. Operating in resilient standalone fallback mode.");
      isPostgresAvailable = false;
    } else {
      isPostgresAvailable = true;
      console.log("✅ [PostgreSQL] Successfully connected to database:", process.env.DB_NAME || "zyntra_db");
      release();
      initializeSchema();
    }
  });
}

async function initializeSchema() {
  const schemaSQL = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      email VARCHAR(200) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(50) DEFAULT 'customer',
      phone VARCHAR(50),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS categories (
      id SERIAL PRIMARY KEY,
      slug VARCHAR(100) UNIQUE NOT NULL,
      name VARCHAR(150) NOT NULL,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      brand VARCHAR(150) NOT NULL,
      category VARCHAR(100) NOT NULL,
      price NUMERIC(10, 2) NOT NULL,
      original_price NUMERIC(10, 2),
      discount INTEGER DEFAULT 0,
      rating NUMERIC(3, 1) DEFAULT 4.5,
      reviews INTEGER DEFAULT 0,
      stock INTEGER DEFAULT 100,
      featured BOOLEAN DEFAULT false,
      new_arrival BOOLEAN DEFAULT false,
      image_key VARCHAR(150),
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS orders (
      id SERIAL PRIMARY KEY,
      order_id VARCHAR(100) UNIQUE NOT NULL,
      user_id VARCHAR(100) NOT NULL,
      items JSONB NOT NULL,
      shipping_address JSONB NOT NULL,
      payment_method VARCHAR(50) NOT NULL,
      status VARCHAR(50) DEFAULT 'Order Placed',
      grand_total NUMERIC(10, 2) NOT NULL,
      estimated_delivery VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  try {
    await pool.query(schemaSQL);
    console.log("✅ [PostgreSQL] Tables verified and initialized.");
  } catch (schemaErr) {
    console.error("❌ [PostgreSQL] Schema initialization error:", schemaErr.message);
  }
}

// In-Memory Fallback Store (populated with products)
const memoryStore = {
  users: [
    {
      id: "admin-1",
      name: "Zyntra Administrator",
      email: "admin@zyntra.com",
      password: "$2a$10$X7mQ3iE1uS8u9gQv0z.jxeYI5fCjU6sO1u2a1m3w8e1p3o", // hashed 'admin123'
      role: "admin",
      phone: "+91 98765 43210",
    },
    {
      id: "user-1",
      name: "Aarav Sharma",
      email: "customer@zyntra.com",
      password: "$2a$10$X7mQ3iE1uS8u9gQv0z.jxeYI5fCjU6sO1u2a1m3w8e1p3o",
      role: "customer",
      phone: "+91 98765 43210",
    },
  ],
  orders: [],
  products: [
    { id: 1, name: "Floral Dress", brand: "Zyntra Luxe", category: "Women", price: 999, originalPrice: 1499, rating: 4.8, reviews: 156, discount: 33, featured: true, newArrival: true, imageKey: "floral-dress" },
    { id: 2, name: "Denim Jacket", brand: "Zyntra Urban", category: "Women", price: 1499, originalPrice: 2199, rating: 4.7, reviews: 120, discount: 32, featured: true, newArrival: false, imageKey: "denim-jacket" },
    { id: 3, name: "High Waist Jeans", brand: "Zyntra Basics", category: "Women", price: 899, originalPrice: 1299, rating: 4.6, reviews: 210, discount: 31, featured: false, newArrival: true, imageKey: "high-waist-jeans" },
    { id: 4, name: "Casual Top", brand: "Zyntra Daily", category: "Women", price: 599, originalPrice: 899, rating: 4.5, reviews: 95, discount: 33, featured: false, newArrival: false, imageKey: "casual-top" },
    { id: 5, name: "Party Gown", brand: "Zyntra Luxe", category: "Women", price: 2999, originalPrice: 4499, rating: 4.9, reviews: 80, discount: 33, featured: true, newArrival: false, imageKey: "party-gown" },
    { id: 6, name: "Sneakers", brand: "Zyntra Sport", category: "Women", price: 1799, originalPrice: 2499, rating: 4.7, reviews: 140, discount: 28, featured: false, newArrival: true, imageKey: "women-sneakers" },
    { id: 7, name: "Formal Shirt", brand: "Zyntra Men", category: "Men", price: 899, originalPrice: 1399, rating: 4.6, reviews: 170, discount: 36, featured: true, newArrival: false, imageKey: "formal-shirt" },
    { id: 8, name: "Oversized Hoodie", brand: "Zyntra Street", category: "Men", price: 1299, originalPrice: 1899, rating: 4.8, reviews: 230, discount: 32, featured: true, newArrival: true, imageKey: "oversized-hoodie" },
    { id: 9, name: "Denim Jeans", brand: "Zyntra Denim", category: "Men", price: 1199, originalPrice: 1699, rating: 4.7, reviews: 190, discount: 29, featured: false, newArrival: false, imageKey: "denim-jeans" },
    { id: 10, name: "Casual T-Shirt", brand: "Zyntra Basics", category: "Men", price: 499, originalPrice: 799, rating: 4.5, reviews: 310, discount: 38, featured: false, newArrival: true, imageKey: "casual-tshirt" },
    { id: 11, name: "Running Shoes", brand: "Zyntra Sport", category: "Men", price: 1999, originalPrice: 2999, rating: 4.8, reviews: 145, discount: 33, featured: true, newArrival: false, imageKey: "running-shoes" },
    { id: 12, name: "Leather Jacket", brand: "Zyntra Luxe", category: "Men", price: 3499, originalPrice: 4999, rating: 4.9, reviews: 75, discount: 30, featured: true, newArrival: false, imageKey: "leather-jacket" },
    { id: 13, name: "Matte Lipstick", brand: "Zyntra Beauty", category: "Beauty", price: 399, originalPrice: 599, rating: 4.6, reviews: 420, discount: 33, featured: false, newArrival: true, imageKey: "matte-lipstick" },
    { id: 14, name: "Liquid Foundation", brand: "Zyntra Glow", category: "Beauty", price: 699, originalPrice: 999, rating: 4.7, reviews: 260, discount: 30, featured: true, newArrival: false, imageKey: "foundation" },
    { id: 15, name: "Luxury Perfume", brand: "Zyntra Aroma", category: "Beauty", price: 1499, originalPrice: 2199, rating: 4.9, reviews: 180, discount: 32, featured: true, newArrival: false, imageKey: "perfume" },
    { id: 16, name: "Face Serum", brand: "Zyntra Skin", category: "Beauty", price: 599, originalPrice: 899, rating: 4.8, reviews: 310, discount: 33, featured: false, newArrival: true, imageKey: "face-serum" },
    { id: 17, name: "Sunscreen SPF 50", brand: "Zyntra Shield", category: "Beauty", price: 449, originalPrice: 649, rating: 4.7, reviews: 520, discount: 31, featured: false, newArrival: false, imageKey: "sunscreen" },
    { id: 18, name: "Makeup Kit", brand: "Zyntra Glam", category: "Beauty", price: 1999, originalPrice: 2999, rating: 4.8, reviews: 110, discount: 33, featured: true, newArrival: false, imageKey: "makeup-kit" },
    { id: 19, name: "Ultrabook Laptop", brand: "TechPro", category: "Electronics", price: 45999, originalPrice: 54999, rating: 4.9, reviews: 90, discount: 16, featured: true, newArrival: true, imageKey: "laptop" },
    { id: 20, name: "Smart Phone Pro", brand: "TechPro", category: "Electronics", price: 24999, originalPrice: 29999, rating: 4.8, reviews: 340, discount: 17, featured: true, newArrival: false, imageKey: "smartphone" },
    { id: 21, name: "Smart Watch", brand: "Pulse", category: "Electronics", price: 2999, originalPrice: 4999, rating: 4.6, reviews: 280, discount: 40, featured: true, newArrival: true, imageKey: "smart-watch" },
    { id: 22, name: "Wireless Earbuds", brand: "SoundWave", category: "Electronics", price: 1499, originalPrice: 2499, rating: 4.7, reviews: 510, discount: 40, featured: false, newArrival: false, imageKey: "wireless-earbuds" },
    { id: 23, name: "Bluetooth Speaker", brand: "SoundWave", category: "Electronics", price: 1299, originalPrice: 1999, rating: 4.5, reviews: 220, discount: 35, featured: false, newArrival: true, imageKey: "bluetooth-speaker" },
    { id: 24, name: "Mechanical Keyboard", brand: "KeyCraft", category: "Electronics", price: 2199, originalPrice: 3299, rating: 4.8, reviews: 175, discount: 33, featured: true, newArrival: false, imageKey: "mechanical-keyboard" },
    { id: 25, name: "Nordic Table Lamp", brand: "Aura Home", category: "Home & Living", price: 899, originalPrice: 1499, rating: 4.7, reviews: 140, discount: 40, featured: false, newArrival: true, imageKey: "table-lamp" },
    { id: 26, name: "Velvet Cushion Set", brand: "CozyNest", category: "Home & Living", price: 699, originalPrice: 1099, rating: 4.6, reviews: 190, discount: 36, featured: true, newArrival: false, imageKey: "cusion-set" },
    { id: 27, name: "Minimalist Wall Clock", brand: "Aura Home", category: "Home & Living", price: 799, originalPrice: 1299, rating: 4.5, reviews: 110, discount: 38, featured: false, newArrival: true, imageKey: "wall-clock" },
    { id: 28, name: "Ceramic Indoor Plant", brand: "GreenLife", category: "Home & Living", price: 499, originalPrice: 799, rating: 4.8, reviews: 230, discount: 38, featured: true, newArrival: false, imageKey: "indoor-plant" },
    { id: 29, name: "Cotton Bedsheet Set", brand: "CozyNest", category: "Home & Living", price: 1299, originalPrice: 1999, rating: 4.7, reviews: 160, discount: 35, featured: false, newArrival: false, imageKey: "bedsheet-set" },
    { id: 30, name: "Artisan Coffee Mug Set", brand: "Aura Home", category: "Home & Living", price: 599, originalPrice: 899, rating: 4.6, reviews: 180, discount: 33, featured: false, newArrival: true, imageKey: "coffee-mug-set" },
  ],
};

module.exports = {
  pool,
  isPostgresAvailable: () => isPostgresAvailable,
  memoryStore,
};
