import ProductCard from "./ProductCard";

function Cart({ cart }) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart</h2>

      {cart.length === 0 && <p>No items</p>}

      <div style={{ display: "flex", gap: "20px" }}>
        {cart.map((p, index) => (
          <ProductCard key={index} product={p} cart={cart} showButton={false} />
        ))}
      </div>
    </div>
  );
}

export default Cart;
