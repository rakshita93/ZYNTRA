import women from "../assets/images/categories/women.png";
import men from "../assets/images/categories/men.png";
import beauty from "../assets/images/categories/beauty.png";
import electronics from "../assets/images/categories/electronics.png";
import homeLiving from "../assets/images/categories/home-living.png";
import accessories from "../assets/images/categories/accessories.png";

export const categoriesData = [
  {
    id: "women",
    name: "Women",
    slug: "women",
    image: women,
    path: "/category/women",
    description: "Trendsetting fashion, dresses, tops & ethnic wear.",
  },
  {
    id: "men",
    name: "Men",
    slug: "men",
    image: men,
    path: "/category/men",
    description: "Premium casuals, formal shirts, jackets & shoes.",
  },
  {
    id: "beauty",
    name: "Beauty",
    slug: "beauty",
    image: beauty,
    path: "/category/beauty",
    description: "Skincare, cosmetics, fragrances & grooming essentials.",
  },
  {
    id: "electronics",
    name: "Electronics",
    slug: "electronics",
    image: electronics,
    path: "/category/electronics",
    description: "Smartphones, laptops, smartwatches & audio gear.",
  },
  {
    id: "home-living",
    name: "Home & Living",
    slug: "home-living",
    image: homeLiving,
    path: "/category/home-living",
    description: "Curated decor, lighting, bedding & living accents.",
  },
  {
    id: "accessories",
    name: "Accessories",
    slug: "accessories",
    image: accessories,
    path: "/category/accessories",
    description: "Bags, sunglasses, watches, wallets & jewelry.",
  },
];

export default categoriesData;
