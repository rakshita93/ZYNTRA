import "../../styles/home/featuredProducts.css";
import products from "../../data/products";
import ProductCard from "../product/ProductCard";

function FeaturedProducts() {

  const featuredProducts = products.filter(
    (product) => product.featured === true
  );

  return (
    <section className="featured-products">

      <div className="container">

        <div className="section-header">
          <span className="section-tag">OUR PICKS</span>

          <h2>Featured Products</h2>

          <p>
            Discover our handpicked selection of products chosen specially for you.
          </p>
        </div>

        <div className="products-grid">

          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedProducts;