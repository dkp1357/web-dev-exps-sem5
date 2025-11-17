import { useState } from "react";

function Signup({ onLogin }) {
  const [id, setId] = useState("");
  const [pw, setPw] = useState("");

  const login = () => {
    if (id === "guest" && pw === "password") {
      onLogin({ id });
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <input
        placeholder="User ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <br />
      <br />
      <input
        placeholder="Password"
        type="password"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
      />
      <br />
      <br />
      <button onClick={login}>Sign Up</button>
    </div>
  );
}

export default Signup;
