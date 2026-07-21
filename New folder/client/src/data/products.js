export const categories = [
  { name: "Fashion", subtitle: "1,300+ items", icon: "Shirt" },
  { name: "Electronics", subtitle: "980+ items", icon: "Headphones" },
  { name: "Beauty", subtitle: "650+ items", icon: "Sparkles" },
  { name: "Home Decor", subtitle: "850+ items", icon: "Lamp" },
  { name: "Gifts", subtitle: "430+ items", icon: "Gift" },
];

export const products = [
  {
    id: 1,
    name: "Sony WH-1000XM5",
    subtitle: "Wireless Headphones",
    category: "Electronics",
    price: 279.99,
    oldPrice: 399.99,
    rating: 4.8,
    reviews: 256,
    badge: "-30%",
    sku: "BZP1001",
    stock: 45,
    image: "/assets/category-collection.png",
    imagePosition: "24% center",
    description:
      "Industry-leading noise cancellation with exceptional sound quality, plush comfort and all-day battery life.",
  },
  {
    id: 2,
    name: "Fossil Gen 6 Smartwatch",
    subtitle: "Stainless Steel",
    category: "Electronics",
    price: 169.99,
    oldPrice: 199.99,
    rating: 4.9,
    reviews: 98,
    badge: "-15%",
    sku: "BZP1002",
    stock: 60,
    image: "/assets/sale-products.png",
    imagePosition: "78% center",
    description: "A polished everyday smartwatch with health tracking, notifications and a timeless steel case.",
  },
  {
    id: 3,
    name: "Nike Air Max 270",
    subtitle: "Men's Shoes",
    category: "Fashion",
    price: 129.99,
    oldPrice: 149.99,
    rating: 4.7,
    reviews: 172,
    badge: "New",
    sku: "BZP1003",
    stock: 80,
    image: "/assets/hero-products.png",
    imagePosition: "67% center",
    description: "Lightweight everyday sneakers with responsive cushioning and a sculpted streetwear profile.",
  },
  {
    id: 4,
    name: "Michael Kors Handbag",
    subtitle: "Jet Set Travel Tote",
    category: "Fashion",
    price: 149.99,
    oldPrice: 179.99,
    rating: 4.8,
    reviews: 89,
    badge: "-15%",
    sku: "BZP1004",
    stock: 35,
    image: "/assets/hero-products.png",
    imagePosition: "88% center",
    description: "A structured carryall with refined hardware, generous storage and effortless everyday style.",
  },
  {
    id: 5,
    name: "Dyson Purifier Cool™",
    subtitle: "Air Purifier Fan",
    category: "Home & Living",
    price: 429.99,
    oldPrice: 469.99,
    rating: 4.6,
    reviews: 74,
    badge: "New",
    sku: "BZP1005",
    stock: 25,
    image: "/assets/category-collection.png",
    imagePosition: "74% center",
    description: "A quiet, modern purifier designed to circulate cleaner air throughout your living space.",
  },
  {
    id: 6,
    name: "Apple AirPods Pro",
    subtitle: "2nd Generation",
    category: "Electronics",
    price: 249.0,
    oldPrice: 279.0,
    rating: 4.8,
    reviews: 310,
    badge: "Hot",
    sku: "BZP1006",
    stock: 75,
    image: "/assets/sale-products.png",
    imagePosition: "96% center",
    description: "Immersive sound, adaptive audio and a comfortable fit in a compact wireless design.",
  },
  {
    id: 7,
    name: "Levi's Denim Jacket",
    subtitle: "Classic Trucker",
    category: "Fashion",
    price: 89.99,
    oldPrice: 109.99,
    rating: 4.7,
    reviews: 143,
    badge: "Best seller",
    sku: "BZP1007",
    stock: 48,
    image: "/assets/category-collection.png",
    imagePosition: "0% center",
    description: "The iconic denim layer, made for easy styling with a comfortable lived-in feel.",
  },
  {
    id: 8,
    name: "Scented Candle Set",
    subtitle: "Calm Home Collection",
    category: "Home & Living",
    price: 36.99,
    oldPrice: 44.99,
    rating: 4.9,
    reviews: 67,
    badge: "Gift pick",
    sku: "BZP1008",
    stock: 90,
    image: "/assets/category-collection.png",
    imagePosition: "49% center",
    description: "Soft, balanced fragrances poured into minimal vessels for a calm, welcoming home.",
  },
];

export const orders = [
  { id: "#BZ10025", customer: "Sophia Martinez", date: "May 19, 2024", total: 129.99, payment: "Paid", status: "Delivered" },
  { id: "#BZ10024", customer: "Daniel Kim", date: "May 19, 2024", total: 65.5, payment: "COD", status: "Processing" },
  { id: "#BZ10023", customer: "James Wilson", date: "May 18, 2024", total: 248.0, payment: "Paid", status: "Confirmed" },
  { id: "#BZ10022", customer: "Olivia Brown", date: "May 18, 2024", total: 99.9, payment: "Paid", status: "Shipped" },
  { id: "#BZ10021", customer: "Liam Taylor", date: "May 17, 2024", total: 159.0, payment: "COD", status: "Processing" },
  { id: "#BZ10020", customer: "Ava Johnson", date: "May 17, 2024", total: 298.0, payment: "Paid", status: "Delivered" },
];

export const customers = [
  { name: "Sophia Martinez", email: "sophia@gmail.com", orders: 12, spent: 1245.6, status: "Active" },
  { name: "Daniel Kim", email: "daniel.kim@gmail.com", orders: 8, spent: 856.3, status: "Active" },
  { name: "James Wilson", email: "james.wilson@gmail.com", orders: 15, spent: 2345.0, status: "Active" },
  { name: "Olivia Brown", email: "olivia.brown@gmail.com", orders: 6, spent: 660.5, status: "Active" },
  { name: "Liam Taylor", email: "liam.taylor@gmail.com", orders: 9, spent: 1125.0, status: "Inactive" },
  { name: "Ava Johnson", email: "ava.johnson@gmail.com", orders: 11, spent: 1980.75, status: "Active" },
];

export const coupons = [
  { code: "WELCOME10", type: "Percentage", discount: "10%", min: "$50.00", usage: "245 / 500", status: "Active" },
  { code: "SAVE20", type: "Percentage", discount: "20%", min: "$100.00", usage: "120 / 300", status: "Active" },
  { code: "FLAT30", type: "Fixed", discount: "$30.00", min: "$150.00", usage: "80 / 200", status: "Active" },
  { code: "NEWUSER15", type: "Percentage", discount: "15%", min: "$0.00", usage: "310 / 1000", status: "Active" },
  { code: "FREESHIP", type: "Fixed", discount: "$0.00", min: "$50.00", usage: "500 / 1000", status: "Active" },
];

export const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export function syncProducts(nextProducts = []) {
  const normalized = nextProducts.map((product) => ({
    ...product,
    oldPrice: product.oldPrice ?? product.comparePrice ?? product.price,
    subtitle: product.subtitle || product.shortDescription || product.category || "Premium product",
    image: product.image || product.imageUrl || "/assets/hero-products.png",
    imagePosition: product.imagePosition || "center",
    badge: product.badge || product.label || "New",
    reviews: Number(product.reviews || product.reviewCount || 0),
    rating: Number(product.rating || 5),
    price: Number(product.price || 0),
    stock: Number(product.stock || 0),
  }));
  products.splice(0, products.length, ...normalized);
}

export function syncCategories(nextCategories = []) {
  const icons = ["Shirt", "Headphones", "Sparkles", "Lamp", "Gift"];
  const normalized = nextCategories.slice(0, 5).map((category, index) => ({
    name: category.name,
    subtitle: category.subtitle || `${category.productCount || 0}+ items`,
    icon: category.icon || icons[index % icons.length],
  }));
  categories.splice(0, categories.length, ...normalized);
}
