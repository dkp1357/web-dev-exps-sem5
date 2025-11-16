function ProductCard({ image, name, price }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "12px", width: "200px" }}>
      <img src={image} alt={name} style={{ width: "100%" }} />
      <h3>{name}</h3>
      <p>₹{price}</p>
    </div>
  );
}

export default ProductCard;
