import "../../styles/home/categories.css";

import women from "../../assets/images/categories/women.png";
import men from "../../assets/images/categories/men.png";
import beauty from "../../assets/images/categories/beauty.png";
import electronics from "../../assets/images/categories/electronics.png";
import homeLiving from "../../assets/images/categories/home-living.png";
import accessories from "../../assets/images/categories/accessories.png";

import { Link } from "react-router-dom";

const categories = [
  {
    name: "Women",
    image: women,
    path: "/category/women",
  },
  {
    name: "Men",
    image: men,
    path: "/category/men",
  },
  {
    name: "Beauty",
    image: beauty,
    path: "/category/beauty",
  },
  {
    name: "Electronics",
    image: electronics,
    path: "/category/electronics",
  },
  {
    name: "Home & Living",
    image: homeLiving,
    path: "/category/home-living",
  },
  {
    name: "Accessories",
    image: accessories,
    path: "/category/accessories",
  },
];

function Categories() {
  return (
    <section className="categories">

      <div className="container">

        <h2 className="section-title">
          Shop by Category
        </h2>

        <p className="section-subtitle">
          Explore our curated collections for every lifestyle.
        </p>

        <div className="category-grid">

          {categories.map((category) => (
            <Link
              to={category.path}
              className="category-card"
              key={category.name}
            >
              <img
                src={category.image}
                alt={category.name}
              />
              <h3>{category.name}</h3>
            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Categories;