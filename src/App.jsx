import ProductCard from "./components/ProductCard";
import pic1 from "./assests/product1.webp";
import pic2 from "./assests/product2.jpg";
import pic3 from "./assests/product3.jpg";

function App() {
  const products = [
    {
      id: 1,
      image: pic1,
      name: "Product 1",
      price: 10000,
    },
    {
      id: 2,
      image: pic2,
      name: "Product 2",
      price: 10000,
    },
    {
      id: 3,
      image: pic3,
      name: "Product 3",
      price: 10000,
    },
  ];

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {products.map((p) => (
        <ProductCard key={p.id} image={p.image} name={p.name} price={p.price} />
      ))}
    </div>
  );
}

export default App;
