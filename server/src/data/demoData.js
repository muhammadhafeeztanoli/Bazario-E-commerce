const now = () => new Date().toISOString();

export const demoCategories = [
  { id: "cat-fashion", name: "Fashion", slug: "fashion", icon: "Shirt", subtitle: "1,300+ items", is_active: true },
  { id: "cat-electronics", name: "Electronics", slug: "electronics", icon: "Headphones", subtitle: "980+ items", is_active: true },
  { id: "cat-beauty", name: "Beauty", slug: "beauty", icon: "Sparkles", subtitle: "650+ items", is_active: true },
  { id: "cat-home", name: "Home & Living", slug: "home-living", icon: "Lamp", subtitle: "850+ items", is_active: true },
  { id: "cat-gifts", name: "Gifts", slug: "gifts", icon: "Gift", subtitle: "430+ items", is_active: true },
];

export const demoProducts = [
  ["demo-1", "Sony WH-1000XM5", "Wireless Headphones", "Electronics", 279.99, 399.99, "-30%", "BZP1001", 45, "/assets/category-collection.png", "24% center"],
  ["demo-2", "Fossil Gen 6 Smartwatch", "Stainless Steel", "Electronics", 169.99, 199.99, "-15%", "BZP1002", 60, "/assets/sale-products.png", "78% center"],
  ["demo-3", "Nike Air Max 270", "Men's Shoes", "Fashion", 129.99, 149.99, "New", "BZP1003", 80, "/assets/hero-products.png", "67% center"],
  ["demo-4", "Michael Kors Handbag", "Jet Set Travel Tote", "Fashion", 149.99, 179.99, "-15%", "BZP1004", 35, "/assets/hero-products.png", "88% center"],
  ["demo-5", "Dyson Purifier Cool™", "Air Purifier Fan", "Home & Living", 429.99, 469.99, "New", "BZP1005", 25, "/assets/category-collection.png", "74% center"],
  ["demo-6", "Apple AirPods Pro", "2nd Generation", "Electronics", 249, 279, "Hot", "BZP1006", 75, "/assets/sale-products.png", "96% center"],
  ["demo-7", "Levi's Denim Jacket", "Classic Trucker", "Fashion", 89.99, 109.99, "Best seller", "BZP1007", 48, "/assets/category-collection.png", "0% center"],
  ["demo-8", "Scented Candle Set", "Calm Home Collection", "Home & Living", 36.99, 44.99, "Gift pick", "BZP1008", 90, "/assets/category-collection.png", "49% center"],
].map(([id, name, subtitle, category, price, compare_price, label, sku, stock, image_url, image_position]) => ({
  id, name, subtitle, category, price, compare_price, label, sku, stock, image_url, image_position,
  rating: 4.8, review_count: 120, short_description: subtitle,
  description: `Premium ${name} selected for quality, design and everyday value.`, is_active: true, created_at: now(),
}));

export const demoOrders = [
  { id: "order-1", order_number: "#BZ10025", customer_name: "Sophia Martinez", customer_email: "sophia@gmail.com", total: 129.99, payment_method: "Paid", status: "Delivered", created_at: now() },
  { id: "order-2", order_number: "#BZ10024", customer_name: "Daniel Kim", customer_email: "daniel@gmail.com", total: 65.5, payment_method: "COD", status: "Processing", created_at: now() },
];

export const demoCustomers = [
  { id: "customer-1", full_name: "Sophia Martinez", email: "sophia@gmail.com", order_count: 12, total_spent: 1245.6, status: "Active" },
  { id: "customer-2", full_name: "Daniel Kim", email: "daniel@gmail.com", order_count: 8, total_spent: 856.3, status: "Active" },
];

export const demoCoupons = [
  { id: "coupon-1", code: "WELCOME10", type: "Percentage", discount_value: 10, min_spend: 50, used_count: 245, usage_limit: 500, status: "Active" },
  { id: "coupon-2", code: "SAVE20", type: "Percentage", discount_value: 20, min_spend: 100, used_count: 120, usage_limit: 300, status: "Active" },
];
