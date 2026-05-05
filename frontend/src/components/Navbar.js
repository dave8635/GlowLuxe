import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("darkMode") === "true"; } catch { return false; }
  });

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    try { localStorage.setItem("darkMode", dark); } catch {}
  }, [dark]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          ✦ GlowLuxe
        </Link>

        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>

          {user && user.role === "admin" && (
            <Link to="/admin" className="nav-link admin-link">Admin</Link>
          )}
        </div>

        <div className="nav-actions">
          <button
            className="btn-toggle"
            onClick={() => setDark(d => !d)}
            aria-label="Toggle dark mode"
          >
            {dark ? "☀️" : "🌙"}
          </button>
          <Link to="/cart" className="cart-icon">
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

                    {user ? (
            <div className="user-menu">
              <Link to="/profile" className="user-name">
                👤 {user.name}
              </Link>
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-outline nav-login-btn">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;