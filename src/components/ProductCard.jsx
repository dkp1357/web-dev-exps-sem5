function ProductCard({ product, addToCart, showButton, cart }) {
  const inCart = cart.some((item) => item.id === product.id);

  return (
    <div style={{ border: "1px solid #ccc", padding: "12px", width: "200px" }}>
      <img src={product.image} alt={product.name} style={{ width: "100%" }} />
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>

      {showButton && (
        <button onClick={() => addToCart(product)} disabled={inCart}>
          {inCart ? "In Cart" : "Add Product"}
        </button>
      )}
    </div>
  );
}

export default ProductCard;
