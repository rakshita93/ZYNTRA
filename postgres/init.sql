-- ZYNTRA E-Commerce PostgreSQL Database Initialization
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

-- Seed Categories
INSERT INTO categories (slug, name, description) VALUES
('women', 'Women', 'Women contemporary and ethnic fashion'),
('men', 'Men', 'Men shirts, trousers, jackets and footwear'),
('beauty', 'Beauty', 'Skincare, cosmetics and fragrances'),
('electronics', 'Electronics', 'Smartphones, audio and laptops'),
('home-living', 'Home & Living', 'Decor, lighting and living essentials'),
('accessories', 'Accessories', 'Bags, watches and jewelry')
ON CONFLICT (slug) DO NOTHING;

-- Seed Initial Users (admin123 and password123)
INSERT INTO users (name, email, password, role, phone) VALUES
('Zyntra Administrator', 'admin@zyntra.com', '$2a$10$X7mQ3iE1uS8u9gQv0z.jxeYI5fCjU6sO1u2a1m3w8e1p3o', 'admin', '+91 98765 43210'),
('Aarav Sharma', 'customer@zyntra.com', '$2a$10$X7mQ3iE1uS8u9gQv0z.jxeYI5fCjU6sO1u2a1m3w8e1p3o', 'customer', '+91 98765 43210')
ON CONFLICT (email) DO NOTHING;

-- Seed Initial Products
INSERT INTO products (name, brand, category, price, original_price, discount, rating, reviews, stock, featured, new_arrival, image_key) VALUES
('Floral Dress', 'Zyntra Luxe', 'Women', 999, 1499, 33, 4.8, 156, 50, true, true, 'floral-dress'),
('Denim Jacket', 'Zyntra Urban', 'Women', 1499, 2199, 32, 4.7, 120, 45, true, false, 'denim-jacket'),
('High Waist Jeans', 'Zyntra Basics', 'Women', 899, 1299, 31, 4.6, 210, 60, false, true, 'high-waist-jeans'),
('Casual Top', 'Zyntra Daily', 'Women', 599, 899, 33, 4.5, 95, 80, false, false, 'casual-top'),
('Party Gown', 'Zyntra Luxe', 'Women', 2999, 4499, 33, 4.9, 80, 25, true, false, 'party-gown'),
('Sneakers', 'Zyntra Sport', 'Women', 1799, 2499, 28, 4.7, 140, 35, false, true, 'women-sneakers'),
('Formal Shirt', 'Zyntra Men', 'Men', 899, 1399, 36, 4.6, 170, 70, true, false, 'formal-shirt'),
('Oversized Hoodie', 'Zyntra Street', 'Men', 1299, 1899, 32, 4.8, 230, 55, true, true, 'oversized-hoodie'),
('Denim Jeans', 'Zyntra Denim', 'Men', 1199, 1699, 29, 4.7, 190, 65, false, false, 'denim-jeans'),
('Casual T-Shirt', 'Zyntra Basics', 'Men', 499, 799, 38, 4.5, 310, 100, false, true, 'casual-tshirt'),
('Running Shoes', 'Zyntra Sport', 'Men', 1999, 2999, 33, 4.8, 145, 40, true, false, 'running-shoes'),
('Leather Jacket', 'Zyntra Luxe', 'Men', 3499, 4999, 30, 4.9, 75, 20, true, false, 'leather-jacket'),
('Matte Lipstick', 'Zyntra Beauty', 'Beauty', 399, 599, 33, 4.6, 420, 120, false, true, 'matte-lipstick'),
('Liquid Foundation', 'Zyntra Glow', 'Beauty', 699, 999, 30, 4.7, 260, 90, true, false, 'foundation'),
('Luxury Perfume', 'Zyntra Aroma', 'Beauty', 1499, 2199, 32, 4.9, 180, 50, true, false, 'perfume'),
('Face Serum', 'Zyntra Skin', 'Beauty', 599, 899, 33, 4.8, 310, 85, false, true, 'face-serum'),
('Sunscreen SPF 50', 'Zyntra Shield', 'Beauty', 449, 649, 31, 4.7, 520, 150, false, false, 'sunscreen'),
('Makeup Kit', 'Zyntra Glam', 'Beauty', 1999, 2999, 33, 4.8, 110, 30, true, false, 'makeup-kit'),
('Ultrabook Laptop', 'TechPro', 'Electronics', 45999, 54999, 16, 4.9, 90, 15, true, true, 'laptop'),
('Smart Phone Pro', 'TechPro', 'Electronics', 24999, 29999, 17, 4.8, 340, 25, true, false, 'smartphone'),
('Smart Watch', 'Pulse', 'Electronics', 2999, 4999, 40, 4.6, 280, 60, true, true, 'smart-watch'),
('Wireless Earbuds', 'SoundWave', 'Electronics', 1499, 2499, 40, 4.7, 510, 95, false, false, 'wireless-earbuds'),
('Bluetooth Speaker', 'SoundWave', 'Electronics', 1299, 1999, 35, 4.5, 220, 70, false, true, 'bluetooth-speaker'),
('Mechanical Keyboard', 'KeyCraft', 'Electronics', 2199, 3299, 33, 4.8, 175, 45, true, false, 'mechanical-keyboard'),
('Nordic Table Lamp', 'Aura Home', 'Home & Living', 899, 1499, 40, 4.7, 140, 40, false, true, 'table-lamp'),
('Velvet Cushion Set', 'CozyNest', 'Home & Living', 699, 1099, 36, 4.6, 190, 50, true, false, 'cusion-set'),
('Minimalist Wall Clock', 'Aura Home', 'Home & Living', 799, 1299, 38, 4.5, 110, 45, false, true, 'wall-clock'),
('Ceramic Indoor Plant', 'GreenLife', 'Home & Living', 499, 799, 38, 4.8, 230, 60, true, false, 'indoor-plant'),
('Cotton Bedsheet Set', 'CozyNest', 'Home & Living', 1299, 1999, 35, 4.7, 160, 40, false, false, 'bedsheet-set'),
('Artisan Coffee Mug Set', 'Aura Home', 'Home & Living', 599, 899, 33, 4.6, 180, 55, false, true, 'coffee-mug-set');
