import Hero from "../../components/home/Hero";
import Categories from "../../components/home/Categories";
import PromoBanner from "../../components/home/PromoBanner";
import FeaturedProducts from "../../components/home/FeaturedProducts";

function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <PromoBanner />
      <FeaturedProducts />
    </>
  );
}

export default Home;