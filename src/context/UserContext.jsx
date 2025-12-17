import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export default function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load user from LocalStorage on page load
    const savedUser = localStorage.getItem("jobifyUser");
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = (email, password) => {
    const saved = JSON.parse(localStorage.getItem("jobifyUser"));

    if (!saved) {
      alert("❌ No account found. Please sign up first.");
      return false;
    }

    if (saved.email === email && saved.password === password) {
      setUser(saved);
      alert(`👋 Welcome back, ${saved.fullname}!`);
      return true;
    }

    alert("❌ Incorrect email or password!");
    return false;
  };

  const logout = () => {
    setUser(null);
    alert("👋 Logged out successfully!");
  };

  return (
    <UserContext.Provider value={{ user, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
