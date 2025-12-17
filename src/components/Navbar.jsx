import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";


export default function Navbar({ theme, toggleTheme }) {
  const location = useLocation();
  const [activePage, setActivePage] = useState("/");

  useEffect(() => {
    setActivePage(location.pathname);
  }, [location]);

  return (
    <nav className={`navbar ${theme}`}>
      <div className="logo">Jobify</div>
      <ul className="nav-links">
        <li className={activePage === "/" ? "active" : ""}>
          <Link to="/">Home</Link>
        </li>
        <li className={activePage === "/about" ? "active" : ""}>
          <Link to="/about">About</Link>
        </li>
        <li className={activePage === "/jobs" ? "active" : ""}>
          <Link to="/jobs">Jobs</Link>
        </li>
        <li className={activePage === "/login" ? "active" : ""}>
          <Link to="/login">Login</Link>
        </li>
        <li className={activePage === "/signup" ? "active" : ""}>
          <Link to="/signup">Signup</Link>
        </li>
      </ul>

      {/* Theme Toggle Button */}
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />

    </nav>
  );
}
