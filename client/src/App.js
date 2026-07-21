import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Storefront from "./components/Storefront";
import { products, syncCategories, syncProducts } from "./data/products";
import { storeApi } from "./services/api";

export default function App() {
  const [page, setPage] = useState("home");
  const [query, setQuery] = useState("");
  const [, refreshCatalog] = useState(0);
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem("bazario-cart")) || []; }
    catch { return []; }
  });
  const [wishlist, setWishlist] = useState([2, 4]);
  const [selectedProduct, setSelectedProduct] = useState(products[0]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    Promise.all([storeApi.products(), storeApi.categories()])
      .then(([productRows, categoryRows]) => {
        if (productRows.length) syncProducts(productRows);
        if (categoryRows.length) syncCategories(categoryRows);
        setSelectedProduct(products[0]);
        refreshCatalog((value) => value + 1);
      })
      .catch(() => {
        // The polished demo catalog remains available until the API is configured.
      });
  }, []);

  useEffect(() => {
    window.localStorage.setItem("bazario-cart", JSON.stringify(cart));
  }, [cart]);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  };

  const addToCart = (product, qty = 1) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      return exists
        ? current.map((item) => item.id === product.id ? { ...item, qty: item.qty + qty } : item)
        : [...current, { ...product, qty }];
    });
    notify(`${product.name} added to cart`);
  };

  const updateQty = (id, qty) => qty < 1
    ? removeFromCart(id)
    : setCart((current) => current.map((item) => item.id === id ? { ...item, qty } : item));
  const removeFromCart = (id) => setCart((current) => current.filter((item) => item.id !== id));
  const toggleWishlist = (id) => {
    setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    notify(wishlist.includes(id) ? "Removed from wishlist" : "Saved to wishlist");
  };

  const navigate = (next) => {
    if (next === "admin") {
      window.location.href = import.meta.env.VITE_ADMIN_URL || "http://localhost:5174";
      return;
    }
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const placeOrder = async () => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    try {
      await storeApi.createOrder({
        customer: { fullName: "Guest Customer", email: "guest@bazario.com" },
        items: cart.map(({ id, qty, price }) => ({ productId: id, quantity: qty, unitPrice: price })),
        subtotal: total,
        total,
        paymentMethod: "cash_on_delivery",
      });
      notify("Order created successfully");
    } catch {
      notify("Demo order ready — connect Supabase to save it");
    }
    navigate("tracking");
  };

  return (
    <div className="site-shell">
      <Header page={page} setPage={navigate} query={query} setQuery={setQuery}
        cartCount={cart.reduce((sum, item) => sum + item.qty, 0)} wishlistCount={wishlist.length} />
      <main className="store-main">
        <Storefront {...{ page, setPage: navigate, query, setQuery, cart, wishlist, addToCart, updateQty,
          removeFromCart, toggleWishlist, selectedProduct, setSelectedProduct, placeOrder }} />
      </main>
      <Footer setPage={navigate} />
      <button className="admin-fab" onClick={() => navigate("admin")}>Admin</button>
      {toast && <div className="toast">✓ {toast}</div>}
    </div>
  );
}
