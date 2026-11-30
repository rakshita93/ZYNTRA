const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");
const { verifyAdmin } = require("../middleware/auth.middleware");

router.post("/", orderController.createOrder);
router.get("/my-orders", orderController.getUserOrders);
router.get("/", verifyAdmin, orderController.getAllOrders);
router.patch("/:orderId/status", verifyAdmin, orderController.updateOrderStatus);

module.exports = router;
