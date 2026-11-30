const { pool, isPostgresAvailable, memoryStore } = require("../config/db");

// Create Order
exports.createOrder = async (req, res, next) => {
  try {
    const { orderId, items, shippingAddress, paymentMethod, pricing, estimatedDelivery, userId } = req.body;

    const newOrder = {
      orderId: orderId || `ZYN-${Date.now()}`,
      userId: userId || req.user?.id || "guest",
      items: items || [],
      shippingAddress: shippingAddress || {},
      paymentMethod: paymentMethod || "COD",
      pricing: pricing || {},
      grandTotal: pricing?.grandTotal || 0,
      status: "Order Placed",
      estimatedDelivery: estimatedDelivery || "In 3 Days",
      createdAt: new Date().toISOString(),
    };

    if (isPostgresAvailable()) {
      await pool.query(
        `INSERT INTO orders (order_id, user_id, items, shipping_address, payment_method, status, grand_total, estimated_delivery)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          newOrder.orderId,
          newOrder.userId,
          JSON.stringify(newOrder.items),
          JSON.stringify(newOrder.shippingAddress),
          newOrder.paymentMethod,
          newOrder.status,
          newOrder.grandTotal,
          newOrder.estimatedDelivery,
        ]
      );
    }

    memoryStore.orders.unshift(newOrder);

    return res.status(201).json({ message: "Order placed successfully", order: newOrder });
  } catch (err) {
    next(err);
  }
};

// Get User Orders
exports.getUserOrders = async (req, res, next) => {
  try {
    const userId = req.user?.id || req.query.userId;
    let orders = [];

    if (isPostgresAvailable() && userId) {
      const q = await pool.query("SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC", [userId]);
      orders = q.rows;
    }

    if (orders.length === 0) {
      orders = memoryStore.orders.filter((o) => !userId || o.userId === userId || o.userId === "guest");
    }

    return res.json({ orders });
  } catch (err) {
    next(err);
  }
};

// Admin: Get all orders
exports.getAllOrders = async (req, res, next) => {
  try {
    let orders = [];
    if (isPostgresAvailable()) {
      const q = await pool.query("SELECT * FROM orders ORDER BY created_at DESC");
      orders = q.rows;
    }

    if (orders.length === 0) {
      orders = memoryStore.orders;
    }

    return res.json({ orders });
  } catch (err) {
    next(err);
  }
};

// Admin: Update order status
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    if (isPostgresAvailable()) {
      await pool.query("UPDATE orders SET status = $1 WHERE order_id = $2", [status, orderId]);
    }

    const o = memoryStore.orders.find((item) => item.orderId === orderId);
    if (o) {
      o.status = status;
    }

    return res.json({ message: "Order status updated successfully", status });
  } catch (err) {
    next(err);
  }
};
