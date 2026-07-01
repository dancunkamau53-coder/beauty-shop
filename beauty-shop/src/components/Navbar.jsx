import React from "react";
import logo from "../assets/logo.png"; // 👈 Hardcoded to search for logo.png

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={logo} alt="Elyon Beauty Logo" />
      </div>
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#shop">Shop</a></li>
        <li><a href="#cart" className="cart-link">🛒 Cart ({cartCount})</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;