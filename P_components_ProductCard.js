function ProductCard({ plant, onAddToCart }) {
  return (
    <div className="card">
      <img src={plant.img} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>₹{plant.price}</p>
      <button onClick={() => onAddToCart(plant)}>Add to Cart</button>
    </div>
  );
}

export default ProductCard;
