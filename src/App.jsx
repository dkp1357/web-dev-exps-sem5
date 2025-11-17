import ProductCard from "./components/ProductCard";
import Navbar from "./components/Navbar";
import Signup from "./components/Signup";
import Cart from "./components/Cart";
import { useState } from "react";
import pic1 from "./assests/product1.webp";
import pic2 from "./assests/product2.jpg";
import pic3 from "./assests/product3.jpg";

function App() {
  const [route, setRoute] = useState("home");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState([]);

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

  const addToCart = (product) => {
    if (!user) return;
    setCart((prev) => [...prev, product]);
  };

  const handleLogin = (usr) => {
    setUser(usr);
    setRoute("home");
  };

  return (
    <div>
      <Navbar setRoute={setRoute} />

      {route === "home" && (
        <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
          {products.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              addToCart={addToCart}
              showButton={true}
              cart={cart}
            />
          ))}
        </div>
      )}

      {route === "signup" && <Signup onLogin={handleLogin} />}
      {route === "cart" && <Cart cart={cart} />}
    </div>
  );
}

export default App;
