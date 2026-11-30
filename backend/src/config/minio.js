const path = require("path");
const fs = require("fs");
const dotenv = require("dotenv");
dotenv.config();

const MINIO_CONFIG = {
  endpoint: process.env.MINIO_ENDPOINT || "minio",
  port: parseInt(process.env.MINIO_PORT || "9000", 10),
  useSSL: process.env.MINIO_USE_SSL === "true",
  accessKey: process.env.MINIO_ACCESS_KEY || "minioadmin",
  secretKey: process.env.MINIO_SECRET_KEY || "minioadmin",
  bucket: process.env.MINIO_BUCKET || "product-images",
};

// Local storage fallback directory
const localUploadsDir = path.join(__dirname, "../../uploads");
if (!fs.existsSync(localUploadsDir)) {
  fs.mkdirSync(localUploadsDir, { recursive: true });
}

module.exports = {
  MINIO_CONFIG,
  localUploadsDir,
};
