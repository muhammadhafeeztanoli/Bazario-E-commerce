const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.message || "Request failed");
  return payload.data ?? payload;
}

export const storeApi = {
  health: () => request("/health"),
  products: () => request("/products"),
  categories: () => request("/categories"),
  createOrder: (order) => request("/orders", { method: "POST", body: JSON.stringify(order) }),
  sendMessage: (message) => request("/messages", { method: "POST", body: JSON.stringify(message) }),
  subscribe: (email) => request("/subscribers", { method: "POST", body: JSON.stringify({ email }) }),
};
