export const CATEGORIES = [
  { id: "women", name: "Women", slug: "women" },
  { id: "men", name: "Men", slug: "men" },
  { id: "beauty", name: "Beauty", slug: "beauty" },
  { id: "electronics", name: "Electronics", slug: "electronics" },
  { id: "home-living", name: "Home & Living", slug: "home-living" },
  { id: "accessories", name: "Accessories", slug: "accessories" },
];

export const SORT_OPTIONS = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Customer Rating", value: "rating" },
  { label: "Newest Arrivals", value: "newest" },
];

export const ORDER_STATUS = {
  PLACED: "Order Placed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export const STORAGE_KEYS = {
  AUTH_TOKEN: "zyntra_token",
  USER: "zyntra_user",
  CART: "zyntra_cart",
  WISHLIST: "zyntra_wishlist",
  ORDERS: "zyntra_orders",
};
