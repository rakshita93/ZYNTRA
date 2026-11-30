const { pool, isPostgresAvailable, memoryStore } = require("../config/db");
const { getCache, setCache, delCache } = require("../config/redis");

// Get all products with filtering, search, sorting and Redis caching
exports.getAllProducts = async (req, res, next) => {
  try {
    const { category, brand, search, minPrice, maxPrice, sort, featured, newArrival } = req.query;

    const cacheKey = `products:query:${JSON.stringify(req.query)}`;
    const cachedData = await getCache(cacheKey);

    if (cachedData) {
      return res.json({ products: cachedData, source: "redis_cache" });
    }

    let products = [];

    if (isPostgresAvailable()) {
      let query = "SELECT * FROM products WHERE 1=1";
      const params = [];

      if (category) {
        params.push(category);
        query += ` AND LOWER(category) = LOWER($${params.length})`;
      }

      if (brand) {
        params.push(brand);
        query += ` AND LOWER(brand) = LOWER($${params.length})`;
      }

      if (search) {
        params.push(`%${search}%`);
        query += ` AND (name ILIKE $${params.length} OR brand ILIKE $${params.length} OR category ILIKE $${params.length})`;
      }

      if (minPrice) {
        params.push(minPrice);
        query += ` AND price >= $${params.length}`;
      }

      if (maxPrice) {
        params.push(maxPrice);
        query += ` AND price <= $${params.length}`;
      }

      if (sort === "price_asc") {
        query += " ORDER BY price ASC";
      } else if (sort === "price_desc") {
        query += " ORDER BY price DESC";
      } else if (sort === "rating") {
        query += " ORDER BY rating DESC";
      } else {
        query += " ORDER BY id ASC";
      }

      const dbRes = await pool.query(query, params);
      products = dbRes.rows;
    }

    // If database returned no rows or is running in standalone mode, use memoryStore
    if (products.length === 0) {
      let list = [...memoryStore.products];

      if (category) {
        list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
      }
      if (brand) {
        list = list.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());
      }
      if (search) {
        const q = search.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
      }
      if (minPrice) {
        list = list.filter((p) => p.price >= parseFloat(minPrice));
      }
      if (maxPrice) {
        list = list.filter((p) => p.price <= parseFloat(maxPrice));
      }
      if (featured === "true") {
        list = list.filter((p) => p.featured);
      }
      if (newArrival === "true") {
        list = list.filter((p) => p.newArrival);
      }

      if (sort === "price_asc") list.sort((a, b) => a.price - b.price);
      else if (sort === "price_desc") list.sort((a, b) => b.price - a.price);
      else if (sort === "rating") list.sort((a, b) => b.rating - a.rating);

      products = list;
    }

    // Cache in Redis for 5 minutes (300 seconds)
    await setCache(cacheKey, products, 300);

    return res.json({ products, count: products.length, source: "database_or_store" });
  } catch (err) {
    next(err);
  }
};

// Get single product by ID
exports.getProductById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const cacheKey = `product:${id}`;

    const cachedProduct = await getCache(cacheKey);
    if (cachedProduct) {
      return res.json({ product: cachedProduct, source: "redis_cache" });
    }

    let product = null;

    if (isPostgresAvailable()) {
      const dbRes = await pool.query("SELECT * FROM products WHERE id = $1", [id]);
      if (dbRes.rows.length > 0) {
        product = dbRes.rows[0];
      }
    }

    if (!product) {
      product = memoryStore.products.find((p) => p.id === id);
    }

    if (!product) {
      return res.status(404).json({ error: "Product not found." });
    }

    await setCache(cacheKey, product, 600);
    return res.json({ product, source: "database_or_store" });
  } catch (err) {
    next(err);
  }
};

// Admin: Create product
exports.createProduct = async (req, res, next) => {
  try {
    const { name, brand, category, price, originalPrice, discount, imageKey, stock, featured, newArrival } = req.body;

    const newProd = {
      id: Date.now(),
      name,
      brand,
      category,
      price: parseFloat(price) || 0,
      originalPrice: parseFloat(originalPrice) || parseFloat(price) || 0,
      discount: parseInt(discount, 10) || 0,
      rating: 4.8,
      reviews: 1,
      stock: parseInt(stock, 10) || 50,
      featured: !!featured,
      newArrival: !!newArrival,
      imageKey: imageKey || "floral-dress",
    };

    if (isPostgresAvailable()) {
      const q = await pool.query(
        `INSERT INTO products (name, brand, category, price, original_price, discount, rating, reviews, stock, featured, new_arrival, image_key)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *`,
        [newProd.name, newProd.brand, newProd.category, newProd.price, newProd.originalPrice, newProd.discount, newProd.rating, newProd.reviews, newProd.stock, newProd.featured, newProd.newArrival, newProd.imageKey]
      );
      newProd.id = q.rows[0].id;
    }

    memoryStore.products.unshift(newProd);

    // Invalidate Redis caches
    await delCache("products:query:{}");

    return res.status(201).json({ message: "Product created successfully", product: newProd });
  } catch (err) {
    next(err);
  }
};

// Admin: Update product
exports.updateProduct = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);
    const updates = req.body;

    if (isPostgresAvailable()) {
      await pool.query(
        "UPDATE products SET name = COALESCE($1, name), price = COALESCE($2, price) WHERE id = $3",
        [updates.name, updates.price, id]
      );
    }

    const index = memoryStore.products.findIndex((p) => p.id === id);
    if (index > -1) {
      memoryStore.products[index] = { ...memoryStore.products[index], ...updates };
    }

    // Invalidate caches
    await delCache(`product:${id}`);
    await delCache("products:query:{}");

    return res.json({ message: "Product updated successfully", product: memoryStore.products[index] });
  } catch (err) {
    next(err);
  }
};

// Admin: Delete product
exports.deleteProduct = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id, 10);

    if (isPostgresAvailable()) {
      await pool.query("DELETE FROM products WHERE id = $1", [id]);
    }

    memoryStore.products = memoryStore.products.filter((p) => p.id !== id);

    await delCache(`product:${id}`);
    await delCache("products:query:{}");

    return res.json({ message: "Product deleted successfully" });
  } catch (err) {
    next(err);
  }
};
