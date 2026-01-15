import { useState } from "react";

export default function Register({ onRegister, goLogin }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!u || !p) return alert("Fill all fields");

    const users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[u]) return alert("User exists");

    users[u] = p;
    localStorage.setItem("users", JSON.stringify(users));
    onRegister(u);
  };

  return (
    <div className="auth">
      <h2>Register</h2>
      <input placeholder="Username" onChange={(e) => setU(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setP(e.target.value)}
      />
      <button onClick={submit}>Register</button>
      <p onClick={goLogin}>Already have account? Login</p>
    </div>
  );
}
