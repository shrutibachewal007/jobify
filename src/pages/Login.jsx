import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("jobifyUser"));

    if (!storedUser) {
      alert("❌ No user found! Please sign up first.");
      return;
    }
    if (storedUser.email === email && storedUser.password === password) {
      alert(`✅ Welcome back, ${storedUser.fullname}!`);
    } else {
      alert("❌ Invalid email or password.");
    }
  }

  return (
    <section className="login">
      <h2>Login to Jobify</h2>
      <form onSubmit={handleLogin}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </section>
  );
}
