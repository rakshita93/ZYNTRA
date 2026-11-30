import menBanner from "../assets/images/banners/men-banner.png";
import womenBanner from "../assets/images/banners/women-banner.png";

export const promoBanners = [
  {
    id: "men-banner",
    title: "Men's Fashion",
    subtitle: "NEW COLLECTION",
    description: "Premium shirts, shoes & accessories up to 50% OFF.",
    image: menBanner,
    ctaText: "Shop Men",
    path: "/category/men",
  },
  {
    id: "women-banner",
    title: "Women's Fashion",
    subtitle: "NEW ARRIVALS",
    description: "Dresses, handbags & beauty essentials.",
    image: womenBanner,
    ctaText: "Shop Women",
    path: "/category/women",
  },
];

export default promoBanners;
