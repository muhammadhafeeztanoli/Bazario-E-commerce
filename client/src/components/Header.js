"use client";

import { Heart, Menu, Search, ShoppingCart, UserRound, X } from "lucide-react";
import { useState } from "react";
import Brand from "./Brand";

export default function Header({ page, setPage, cartCount, wishlistCount, query, setQuery }) {
  const [open, setOpen] = useState(false);
  const nav = ["Home", "Shop", "Categories", "Deals", "New Arrivals", "About", "Contact"];

  const go = (name) => {
    setPage(name.toLowerCase().replace(" ", "-"));
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand onClick={() => go("Home")} />
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          {nav.map((item) => (
            <button key={item} className={page === item.toLowerCase().replace(" ", "-") ? "active" : ""} onClick={() => go(item)}>
              {item}
            </button>
          ))}
          <button className="mobile-admin" onClick={() => go("Admin")}>Admin dashboard</button>
        </nav>
        <div className="header-actions">
          <label className="header-search" aria-label="Search products">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} onFocus={() => page !== "shop" && setPage("shop")} placeholder="Search products..." />
          </label>
          <button className="icon-button hide-small" onClick={() => go("Wishlist")} aria-label="Wishlist">
            <Heart size={18} />{wishlistCount > 0 && <span>{wishlistCount}</span>}
          </button>
          <button className="text-button hide-small" onClick={() => go("Account")}><UserRound size={17} /> Sign in</button>
          <button className="cart-button" onClick={() => go("Cart")}><ShoppingCart size={18} /> <span className="cart-label">Cart</span><b>{cartCount}</b></button>
          <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}
