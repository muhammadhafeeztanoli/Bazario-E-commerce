const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

async function request(path, options = {}) {
  const token = window.localStorage.getItem("bazario-admin-token");
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || "Request failed");
  return payload.data ?? payload;
}

export const adminApi = {
  login: (email, password) => request("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  dashboard: () => request("/dashboard"),
  products: () => request("/products"),
  createProduct: (product) => request("/products", { method: "POST", body: JSON.stringify(product) }),
  updateProduct: (id, product) => request(`/products/${id}`, { method: "PATCH", body: JSON.stringify(product) }),
  deleteProduct: (id) => request(`/products/${id}`, { method: "DELETE" }),
  orders: () => request("/orders"),
  updateOrder: (id, order) => request(`/orders/${id}`, { method: "PATCH", body: JSON.stringify(order) }),
  customers: () => request("/customers"),
  coupons: () => request("/coupons"),
  createCoupon: (coupon) => request("/coupons", { method: "POST", body: JSON.stringify(coupon) }),
  deleteCoupon: (id) => request(`/coupons/${id}`, { method: "DELETE" }),
};
