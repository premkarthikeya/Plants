function Cart({ cartItems }) {
  return (
    <div className="cart">
      <h3>🛒 Cart: {cartItems.length} Items</h3>
      {cartItems.map((item, index) => (
        <p key={index}>
          {item.name} - ₹{item.price}
        </p>
      ))}
    </div>
  );
}
export default Cart;
