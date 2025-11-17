function Navbar({ setRoute }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "12px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <span style={{ cursor: "pointer" }} onClick={() => setRoute("home")}>
        Home
      </span>
      <span style={{ cursor: "pointer" }} onClick={() => setRoute("signup")}>
        User Signup
      </span>
      <span style={{ cursor: "pointer" }} onClick={() => setRoute("cart")}>
        View Cart
      </span>
    </div>
  );
}

export default Navbar;
