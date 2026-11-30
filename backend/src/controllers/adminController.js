const { memoryStore, pool, isPostgresAvailable } = require("../config/db");

exports.getStats = async (req, res, next) => {
  try {
    let productsCount = memoryStore.products.length;
    let ordersCount = memoryStore.orders.length;
    let revenue = memoryStore.orders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
    let usersCount = memoryStore.users.length;

    if (isPostgresAvailable()) {
      const pRes = await pool.query("SELECT COUNT(*) FROM products");
      productsCount = parseInt(pRes.rows[0].count, 10);

      const oRes = await pool.query("SELECT COUNT(*), COALESCE(SUM(grand_total), 0) as total FROM orders");
      ordersCount = parseInt(oRes.rows[0].count, 10);
      revenue = parseFloat(oRes.rows[0].total);

      const uRes = await pool.query("SELECT COUNT(*) FROM users");
      usersCount = parseInt(uRes.rows[0].count, 10);
    }

    return res.json({
      revenue,
      ordersCount,
      productsCount,
      usersCount,
    });
  } catch (err) {
    next(err);
  }
};
