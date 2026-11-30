# ZYNTRA - Modern Full-Stack E-Commerce Platform

ZYNTRA is a complete, production-grade e-commerce application built with React, Node.js, Express, PostgreSQL, Redis, MinIO, and containerized with Docker & Docker Compose.

---

## Architecture & Technology Stack

| Layer | Technology | Description |
|---|---|---|
| **Frontend** | React 19 + Vite | Responsive customer storefront & admin UI |
| **Styling** | Vanilla CSS / CSS Modules | Custom design system with modern theme variables |
| **Routing** | React Router v7 | Dynamic client-side routing & protected routes |
| **State** | React Context API | Cart, Wishlist, and Auth state with LocalStorage sync |
| **Backend API** | Node.js + Express 5 | RESTful API for products, orders, auth & analytics |
| **Database** | PostgreSQL 16 | Relational data model with auto-seeding schema |
| **Caching** | Redis 7 | High-performance read caching with TTL invalidation |
| **Object Storage** | MinIO (Chainguard) | S3-compatible private object storage for product assets |
| **Containers** | Docker & Docker Compose | Multi-container orchestration with Nginx web server |

---

## Features

### Customer Experience
- **Interactive Navigation**: Dynamic categories, live search modal, sticky header, and mobile drawer.
- **Product Catalog**: Multi-filtering (Price, Categories, Brands, Ratings) and sorting (Price low/high, Popularity, Newest).
- **Product Details Page**: High-resolution image view, variant selectors (sizes & colors), quantity counter, specifications, customer reviews, and related recommendations.
- **Shopping Bag**: Real-time total calculation, free shipping threshold indicator, and promo discount codes (`ZYNTRA10`, `WELCOME20`).
- **Wishlist**: Quick-save favorite items with 1-click "Move to Bag".
- **Secure Checkout**: Multi-step flow for address selection, delivery speed, and payment options (COD, UPI, Cards).
- **Order Tracking**: Order history with timeline tracking badges (`Placed`, `Processing`, `Shipped`, `Delivered`, `Cancelled`) and order cancellation.
- **Authentication**: JWT authentication with user profile and saved delivery addresses.

### Admin Dashboard (`/admin`)
- **Real-Time KPIs**: Total Revenue, Total Orders, Active Catalog Items, and Customer Counts.
- **Product Catalog Management**: Add new products via modal, edit prices, delete items.
- **Order Management**: View shipping addresses, item breakdowns, and update order statuses in real-time.

---

## Project Structure

```text
ecommerce-platform/
├── frontend/             # React 19 + Vite frontend
│   ├── src/
│   │   ├── components/   # Layout, Home, Product components
│   │   ├── context/      # Auth, Cart, Wishlist state
│   │   ├── data/         # Catalog products & category definitions
│   │   ├── pages/        # Home, Products, Details, Cart, Checkout, Admin, etc.
│   │   ├── routes/       # AppRouter, ProtectedRoute, AdminRoute
│   │   └── services/     # Axios API service layer
│   ├── Dockerfile        # Multi-stage build with Nginx
│   └── nginx.conf
├── backend/              # Node.js + Express API
│   ├── src/
│   │   ├── config/       # PostgreSQL pool, Redis client, MinIO config
│   │   ├── controllers/  # Auth, Products, Orders, Admin controllers
│   │   ├── middleware/   # JWT verification & error handling
│   │   └── routes/       # REST API endpoints
│   ├── Dockerfile
│   └── package.json
├── postgres/
│   └── init.sql          # Auto-initialization schema and seed data
└── docker-compose.yml    # Full-stack container orchestration
```

---

## Getting Started

### Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
- (Optional for non-docker local development) Node.js 18+ and PostgreSQL.

### Run with Docker Compose

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/zyntra-ecommerce.git
   cd zyntra-ecommerce
   ```

2. Start the full application:
   ```bash
   docker-compose up --build -d
   ```

3. Open your browser:
   - **Storefront**: [http://localhost:3000](http://localhost:3000)
   - **Backend API**: [http://localhost:5000/api/health](http://localhost:5000/api/health)
   - **MinIO Console**: [http://localhost:9001](http://localhost:9001) (`minioadmin` / `minioadmin`)

4. Stop all services:
   ```bash
   docker-compose down
   ```

---

## Demo Credentials
- **Admin**: `admin@zyntra.com` / `admin123`
- **Customer**: `customer@zyntra.com` / `password123`

---

## License
MIT License
