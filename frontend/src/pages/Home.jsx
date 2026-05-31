import ProductCard from "../components/ProductCard";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      <h1>Featured Products</h1>

      <div className="products">
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
    </div>
  );
}

export default Home;