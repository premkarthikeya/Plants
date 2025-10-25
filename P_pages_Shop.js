import plants from "../data/plants";
import ProductCard from "../components/ProductCard";

function Shop({ onAddToCart }) {
  return (
    <section className="shop">
      <h2>Our Green Collection</h2>
      <div className="product-list">
        {plants.map((plant) => (
          <ProductCard
            key={plant.id}
            plant={plant}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  );
}

export default Shop;
