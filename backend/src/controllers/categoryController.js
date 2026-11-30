const categories = [
  { id: "women", name: "Women", slug: "women", description: "Women's contemporary and ethnic fashion" },
  { id: "men", name: "Men", slug: "men", description: "Men's shirts, trousers, jackets and footwear" },
  { id: "beauty", name: "Beauty", slug: "beauty", description: "Skincare, cosmetics and fragrances" },
  { id: "electronics", name: "Electronics", slug: "electronics", description: "Smartphones, audio and laptops" },
  { id: "home-living", name: "Home & Living", slug: "home-living", description: "Decor, lighting and living essentials" },
  { id: "accessories", name: "Accessories", slug: "accessories", description: "Bags, watches and jewelry" },
];

exports.getAllCategories = (req, res) => {
  return res.json({ categories });
};
