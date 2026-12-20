"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cartItems } = useCart();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    fetch("/api/session", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : { authenticated: false })
      .then((data) => setAuthenticated(Boolean(data.authenticated)))
      .catch(() => setAuthenticated(false));
  }, []);

  const logout = async () => {
    const response = await fetch("/api/logout", { method: "POST" });
    if (response.ok || response.status === 503) {
      setAuthenticated(false);
      window.location.assign("/");
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo">
          <a href="#home">Chronova</a>
        </div>

        <ul className="nav-links">
          <li>
            <Link href="/">Home</Link>
          </li>

          <li>
            <Link href="/products">Collection</Link>
          </li>

          <li>
            <Link href="/about">About</Link>
          </li>

          <li>
            <Link href="/reviews">Reviews</Link>
          </li>

          <li>
            <Link href="/charts">Charts</Link>
          </li>

          {authenticated ? (
            <li>
              <button
                type="button"
                className="nav-link-button"
                onClick={logout}
              >
                Logout
              </button>
            </li>
          ) : (
            <li>
              <Link href="/login">Login</Link>
            </li>
          )}

          <li>
            <Link href="/cart">Cart ({cartItems.length})</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
