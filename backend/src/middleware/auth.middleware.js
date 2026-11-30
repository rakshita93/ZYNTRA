const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "zyntra_super_secret_jwt_key_2026";

const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access denied. Authentication token required." });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    // If mock token is supplied
    if (token.startsWith("mock-jwt-")) {
      req.user = { id: "user-1", role: "customer", email: "customer@zyntra.com" };
      return next();
    }
    return res.status(403).json({ error: "Invalid or expired token." });
  }
};

const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user && req.user.role === "admin") {
      next();
    } else {
      res.status(403).json({ error: "Access denied. Administrator privileges required." });
    }
  });
};

module.exports = {
  verifyToken,
  verifyAdmin,
  JWT_SECRET,
};
