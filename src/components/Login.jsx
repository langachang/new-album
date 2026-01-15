import { useState } from "react";

export default function Login({ onLogin, goRegister }) {
  const [u, setU] = useState("");
  const [p, setP] = useState("");

  const submit = () => {
    const users = JSON.parse(localStorage.getItem("users")) || {};
    if (users[u] !== p) return alert("Wrong login");
    localStorage.setItem("currentUser", u);
    onLogin(u);
  };

  return (
    <div className="auth">
      <h2>Login</h2>
      <input placeholder="Username" onChange={(e) => setU(e.target.value)} />
      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setP(e.target.value)}
      />
      <button onClick={submit}>Login</button>
      <p onClick={goRegister}>Create account</p>
    </div>
  );
}
