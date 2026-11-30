const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const { verifyAdmin } = require("../middleware/auth.middleware");

router.get("/stats", verifyAdmin, adminController.getStats);

module.exports = router;
