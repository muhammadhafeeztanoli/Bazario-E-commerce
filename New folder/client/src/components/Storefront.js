"use client";

import {
  ArrowLeft, ArrowRight, BadgeCheck, Box, Check, ChevronRight, CreditCard, Gift,
  Headphones, Heart, Lamp, MapPin, Minus, PackageCheck, Plus, Search, ShieldCheck, Shirt,
  ShoppingBag, Sparkles, Truck, Undo2, X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { categories, formatPrice, products } from "../data/products";
import { storeApi } from "../services/api";
import ProductCard from "./ProductCard";

const categoryIcons = { Shirt, Headphones, Sparkles, Lamp, Gift };

function SectionTitle({ title, action, onClick }) {
  return <div className="section-title"><h2>{title}</h2>{action && <button onClick={onClick}>{action} <ArrowRight size={14} /></button>}</div>;
}

function FeatureStrip() {
  const items = [
    [Truck, "Fast Delivery", "Get your orders quickly"],
    [CreditCard, "Secure Payment", "100% safe & secure"],
    [Undo2, "Easy Returns", "Hassle-free returns"],
    [Headphones, "24/7 Support", "We’re here to help"],
  ];
  return <div className="feature-strip">{items.map(([Icon, title, text]) => <div key={title}><span><Icon size={20} /></span><div><b>{title}</b><small>{text}</small></div></div>)}</div>;
}

export function HomePage({ setPage, addToCart, toggleWishlist, wishlist, openProduct }) {
  const featured = products.slice(0, 5);
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">New collection 2026</p>
          <h1>Shop smart.<br /><span>Live better.</span></h1>
          <p className="hero-description">Discover premium products across fashion, electronics, home & more. Quality you love, prices you’ll cherish.</p>
          <div className="hero-actions"><button className="primary-button" onClick={() => setPage("shop")}>Shop Now <ArrowRight size={16} /></button><button className="outline-button" onClick={() => setPage("categories")}>Explore Categories</button></div>
          <div className="hero-trust"><span><Truck size={16} /> Free shipping</span><span><Undo2 size={16} /> Easy returns</span><span><ShieldCheck size={16} /> Secure payments</span></div>
        </div>
        <div className="hero-art"><img src="/assets/hero-products.png" alt="Premium headphones, handbag, sneaker and smartwatch" /></div>
      </section>

      <section className="home-section">
        <SectionTitle title="Shop by Category" action="View All Categories" onClick={() => setPage("categories")} />
        <div className="category-grid">
          {categories.map((category) => {
            const Icon = categoryIcons[category.icon];
            return <button key={category.name} className="category-card" onClick={() => setPage("shop")}><span><Icon size={38} strokeWidth={1.5} /></span><div><b>{category.name}</b><small>{category.subtitle}</small></div><i><ChevronRight size={14} /></i></button>;
          })}
        </div>
        <img className="category-collection" src="/assets/category-collection.png" alt="Fashion, electronics, beauty, home decor and gift categories" />
      </section>

      <section className="home-section">
        <SectionTitle title="Featured Products" action="View All Products" onClick={() => setPage("shop")} />
        <div className="product-grid featured-grid">{featured.map((product) => <ProductCard key={product.id} {...{ product, addToCart, toggleWishlist, wishlist, openProduct }} />)}</div>
      </section>

      <section className="sale-banner">
        <img src="/assets/sale-products.png" alt="Flash sale products" />
        <div className="sale-content"><small>Flash sale</small><h2>Don’t Miss Out!<br />Up to 60% Off</h2><button onClick={() => setPage("deals")}>Shop the Sale</button></div>
        <div className="countdown"><p>Sale ends in:</p>{[["02", "Days"], ["14", "Hours"], ["37", "Mins"], ["45", "Secs"]].map(([n, unit]) => <div key={unit}><b>{n}</b><span>{unit}</span></div>)}</div>
      </section>

      <FeatureStrip />
      <section className="story-grid">
        <article className="loved-card"><p>Loved by Thousands<br />of Shoppers</p><div className="avatar-stack"><span>JM</span><span>SK</span><span>OL</span><span>DK</span><span>+2k</span></div><div className="review-line"><span>★★★★★</span> 4.9/5 <small>(12,500+ reviews)</small></div></article>
        <article className="story-card"><div><p>Our Story</p><small>At Bazario, we believe shopping should be simple, enjoyable, and rewarding. We bring you the best products with unmatched quality and service you can trust.</small><button onClick={() => setPage("about")}>Learn More</button></div><div className="story-scene"><Lamp size={72} /><span></span></div></article>
      </section>
    </>
  );
}

export function ShopPage({ query, setQuery, addToCart, toggleWishlist, wishlist, openProduct, initialCategory = "All" }) {
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState("popular");
  const visible = useMemo(() => products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => `${p.name} ${p.subtitle}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : b.rating - a.rating), [category, query, sort]);
  const filters = ["All", "Fashion", "Electronics", "Home & Living"];
  return (
    <section className="page-shell shop-page">
      <div className="page-heading"><div><small>Home / Shop</small><h1>Shop</h1><p>Discover products selected for quality, design and everyday value.</p></div><label className="big-search"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." /></label></div>
      <div className="chip-row">{filters.map((item) => <button className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>
      <div className="catalog-layout">
        <aside className="filters-panel"><div className="filter-title"><b>Filters</b><button onClick={() => setCategory("All")}>Clear all</button></div><h3>Category</h3>{filters.slice(1).map((item) => <label key={item}><input type="radio" checked={category === item} onChange={() => setCategory(item)} /> {item}</label>)}<h3>Price Range</h3><input className="range" type="range" min="0" max="500" defaultValue="350" /><div className="range-label"><span>$0</span><span>$500+</span></div><h3>Rating</h3>{[4, 3, 2].map((value) => <label key={value}><input type="checkbox" /> <span className="stars">{"★".repeat(value)}{"☆".repeat(5-value)}</span> & up</label>)}</aside>
        <div className="catalog-main"><div className="catalog-bar"><span>Showing <b>{visible.length}</b> products</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="popular">Sort by: Popular</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option></select></div><div className="product-grid shop-grid">{visible.map((product) => <ProductCard key={product.id} {...{ product, addToCart, toggleWishlist, wishlist, openProduct }} />)}</div>{visible.length === 0 && <div className="empty-state"><Search size={40} /><h2>No products found</h2><p>Try another search or clear your filters.</p></div>}</div>
      </div>
    </section>
  );
}

export function ProductPage({ product, addToCart, toggleWishlist, wishlist, setPage }) {
  const [qty, setQty] = useState(1);
  const liked = wishlist.includes(product.id);
  return (
    <section className="page-shell product-detail-page">
      <button className="back-link" onClick={() => setPage("shop")}><ArrowLeft size={16} /> Back to shop</button>
      <div className="breadcrumb">Home <ChevronRight size={13} /> {product.category} <ChevronRight size={13} /> {product.name}</div>
      <div className="product-detail-grid">
        <div className="detail-gallery"><div className="thumb-column">{[1,2,3,4].map((x) => <button key={x}><img src={product.image} alt="" style={{ objectPosition: product.imagePosition }} /></button>)}</div><div className="detail-main-image"><span>{product.badge}</span><img src={product.image} alt={product.name} style={{ objectPosition: product.imagePosition }} /></div></div>
        <div className="detail-copy"><p className="detail-category">{product.category}</p><h1>{product.name}<br /><small>{product.subtitle}</small></h1><div className="detail-rating"><span>★★★★★</span> {product.rating} ({product.reviews} reviews) <i>• 256 sold</i></div><div className="detail-price">{formatPrice(product.price)} <del>{formatPrice(product.oldPrice)}</del></div><div className="save-note">You save {formatPrice(product.oldPrice - product.price)}</div><p>{product.description}</p><div className="color-choice"><b>Color: Black</b><div><button className="black active"></button><button className="cream"></button><button className="silver"></button></div></div><div className="detail-buy-row"><div className="qty"><button onClick={() => setQty(Math.max(1, qty-1))}><Minus size={15} /></button><span>{qty}</span><button onClick={() => setQty(qty+1)}><Plus size={15} /></button></div><button className="primary-button" onClick={() => addToCart(product, qty)}>Add to Cart</button><button className="buy-now" onClick={() => { addToCart(product, qty); setPage("cart"); }}>Buy Now</button><button className={`detail-wish ${liked ? "liked" : ""}`} onClick={() => toggleWishlist(product.id)}><Heart fill={liked ? "currentColor" : "none"} /></button></div><div className="detail-benefits"><span><Truck size={20} /><b>Free Shipping</b><small>On orders over $50</small></span><span><Undo2 size={20} /><b>30-Day Returns</b><small>Hassle-free returns</small></span><span><ShieldCheck size={20} /><b>Secure Checkout</b><small>Protected payment</small></span></div></div>
      </div>
      <div className="detail-tabs"><div><button className="active">Description</button><button>Specifications</button><button>Reviews ({product.reviews})</button><button>Shipping & Returns</button></div><p>{product.description} Designed for daily life, it combines thoughtful details, premium materials and dependable performance. Every purchase is protected by our easy return policy and responsive support.</p><ul><li>Premium materials and finish</li><li>Carefully inspected before dispatch</li><li>Manufacturer warranty included</li></ul></div>
    </section>
  );
}

export function CartPage({ cart, updateQty, removeFromCart, setPage, placeOrder }) {
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = applied ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  if (!cart.length) return <section className="page-shell"><div className="empty-state large"><ShoppingBag size={54} /><h1>Your cart is empty</h1><p>Add something you love and it will appear here.</p><button className="primary-button" onClick={() => setPage("shop")}>Start Shopping</button></div></section>;
  return (
    <section className="page-shell cart-page"><div className="checkout-steps"><b className="active">Cart</b><span></span><b>Checkout</b><span></span><b>Payment</b><span></span><b>Review</b></div><div className="cart-title"><h1>Your Cart <small>({cart.length})</small></h1><button onClick={() => setPage("shop")}>Continue Shopping <ArrowRight size={15} /></button></div><div className="cart-layout"><div className="cart-list">{cart.map((item) => <article className="cart-item" key={item.id}><img src={item.image} alt={item.name} style={{ objectPosition: item.imagePosition }} /><div><b>{item.name}</b><p>{item.subtitle}</p><small>Color: Black</small></div><div className="qty"><button onClick={() => updateQty(item.id, item.qty-1)}><Minus size={14} /></button><span>{item.qty}</span><button onClick={() => updateQty(item.id, item.qty+1)}><Plus size={14} /></button></div><strong>{formatPrice(item.price * item.qty)}</strong><button className="remove" onClick={() => removeFromCart(item.id)}><X size={18} /></button></article>)}</div><aside className="order-summary"><h2>Order Summary</h2><div><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div><div><span>Shipping</span><b className="green">Free</b></div>{applied && <div><span>Discount (WELCOME10)</span><b className="red">-{formatPrice(discount)}</b></div>}<div className="summary-total"><span>Total</span><b>{formatPrice(total)}</b></div><label>Apply Coupon<input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="WELCOME10" /><button onClick={() => setApplied(coupon.trim().toUpperCase() === "WELCOME10")}>Apply</button></label><button className="checkout-button" onClick={placeOrder}>Proceed to Checkout</button><div className="payment-logos">VISA <b>●●</b> PayPal <strong>G Pay</strong></div><small><ShieldCheck size={13} /> Secure Checkout</small></aside></div><FeatureStrip /></section>
  );
}

export function TrackingPage({ cart }) {
  const item = cart[0] || products[0];
  return <section className="page-shell tracking-page"><button className="back-link"><ArrowLeft size={16} /> Back to orders</button><div className="tracking-head"><div><small>Order #BZ10025</small><h1>Order Tracking</h1><p>Placed on May 18, 2026</p></div><span>Delivered</span></div><div className="tracking-progress">{[[PackageCheck,"Order Placed","May 18"],[Check,"Confirmed","May 18"],[Box,"Shipped","May 19"],[Truck,"Out for Delivery","May 20"],[BadgeCheck,"Delivered","May 21"]].map(([Icon,label,date],i)=><div key={label} className="complete"><i><Icon size={16}/></i><b>{label}</b><small>{date}</small>{i<4&&<span></span>}</div>)}</div><div className="map-card"><div className="map-route"><i></i><b></b><span><MapPin /></span></div></div><div className="delivery-note"><BadgeCheck /><div><b>Delivered on May 21, 2026 at 2:35 PM</b><p>Your package has been delivered safely.</p></div></div><div className="tracking-bottom"><article><h3>Tracking Details</h3><p>Carrier <b>FedEx</b></p><p>Tracking Number <b>123890AA345667890</b></p><button>View Tracking Page</button></article><article><h3>Order Items</h3><div><img src={item.image} alt={item.name}/><span><b>{item.name}</b><small>Qty: {item.qty || 1}</small></span><strong>{formatPrice(item.price)}</strong></div></article></div></section>;
}

export function AccountPage({ setPage }) {
  return <section className="page-shell account-page"><aside><div className="account-user"><span>SM</span><div><b>Sarah Miller</b><small>sarah@email.com</small></div></div>{["Dashboard","My Orders","Order Tracking","Wishlist","Addresses","Payment Methods","Account Details","Settings"].map((item)=><button key={item} className={item==="Dashboard"?"active":""} onClick={()=> item==="Order Tracking"?setPage("tracking"):item==="Wishlist"?setPage("wishlist"):null}>{item}<ChevronRight size={14}/></button>)}<button>Logout</button></aside><div className="account-main"><p>Welcome back, Sarah!</p><h1>Here’s what’s happening with your account.</h1><div className="account-stats">{[[ShoppingBag,"12","Orders"],[Heart,"3","Wishlist Items"],[MapPin,"2","Addresses"],[CreditCard,"$50.00","Reward Balance"]].map(([Icon,n,t])=><article key={t}><Icon/><div><b>{n}</b><small>{t}</small></div></article>)}</div><div className="account-panels"><article><SectionTitle title="Recent Orders" action="View All Orders"/><div className="mini-orders">{products.slice(0,4).map((p,i)=><div key={p.id}><img src={p.image} alt=""/><span><b>Order #BZ1002{i+1}</b><small>May {12+i}, 2026</small></span><em>{i%2?"Shipped":"Delivered"}</em><strong>{formatPrice(p.price)}</strong></div>)}</div></article><article><SectionTitle title="Wishlist" action="View All" onClick={()=>setPage("wishlist")}/>{products.slice(0,3).map(p=><div className="mini-wish" key={p.id}><img src={p.image} alt=""/><span><b>{p.name}</b><small>{formatPrice(p.price)}</small></span></div>)}</article></div></div></section>;
}

export function InfoPage({ type, setPage }) {
  const [messageState,setMessageState]=useState({name:"",email:"",message:""});
  const [sent,setSent]=useState(false);
  const content = {
    about: ["Built for better everyday shopping.", "Bazario brings together thoughtfully selected products, honest pricing and service that treats every customer like a regular."],
    contact: ["We’re here to help.", "Questions about a product or an order? Send us a message and our support team will get back to you quickly."],
    categories: ["Explore every category.", "From new technology to personal style and calm home essentials, discover what fits your life."],
    deals: ["Big value. Limited time.", "Explore special prices across our most-loved products while stock lasts."],
    "new-arrivals": ["Fresh finds just landed.", "Meet the newest products selected by our team for design, quality and everyday usefulness."],
  }[type] || ["Bazario", "Premium products, honest prices."];
  const submitMessage=async(event)=>{event.preventDefault();await storeApi.sendMessage(messageState);setSent(true);setMessageState({name:"",email:"",message:""})};
  return <section className={`page-shell info-page ${type}`}><div className="info-hero"><small>{type.replace("-"," ")}</small><h1>{content[0]}</h1><p>{content[1]}</p><button className="primary-button" onClick={()=>setPage("shop")}>Explore the shop <ArrowRight size={16}/></button></div>{type==="contact"?<form className="contact-form" onSubmit={submitMessage}><label>Name<input required value={messageState.name} onChange={e=>setMessageState({...messageState,name:e.target.value})} placeholder="Your full name"/></label><label>Email<input required type="email" value={messageState.email} onChange={e=>setMessageState({...messageState,email:e.target.value})} placeholder="you@email.com"/></label><label className="full">Message<textarea required value={messageState.message} onChange={e=>setMessageState({...messageState,message:e.target.value})} placeholder="How can we help?" rows="6"/></label><button className="primary-button">{sent?"Message Sent ✓":"Send Message"}</button></form>:<div className="info-values">{[[Sparkles,"Curated quality"],[ShieldCheck,"Protected shopping"],[Truck,"Fast, reliable delivery"]].map(([Icon,t])=><article key={t}><Icon/><h2>{t}</h2><p>Simple choices, clear information and dependable support from click to delivery.</p></article>)}</div>}</section>;
}

export default function Storefront({ page, setPage, query, setQuery, cart, wishlist, addToCart, updateQty, removeFromCart, toggleWishlist, selectedProduct, setSelectedProduct, placeOrder }) {
  const openProduct = (product) => { setSelectedProduct(product); setPage("product"); window.scrollTo(0,0); };
  if (page === "shop") return <ShopPage {...{query,setQuery,addToCart,toggleWishlist,wishlist,openProduct}}/>;
  if (page === "product") return <ProductPage product={selectedProduct || products[0]} {...{addToCart,toggleWishlist,wishlist,setPage}}/>;
  if (page === "cart") return <CartPage {...{cart,updateQty,removeFromCart,setPage,placeOrder}}/>;
  if (page === "tracking") return <TrackingPage cart={cart}/>;
  if (page === "account") return <AccountPage setPage={setPage}/>;
  if (page === "wishlist") return <section className="page-shell wishlist-page"><div className="page-heading"><div><small>Your collection</small><h1>Wishlist</h1><p>Everything you saved, all in one place.</p></div></div><div className="product-grid">{products.filter(p=>wishlist.includes(p.id)).map(product=><ProductCard key={product.id} {...{product,addToCart,toggleWishlist,wishlist,openProduct}}/>)}</div>{wishlist.length===0&&<div className="empty-state large"><Heart size={48}/><h2>Your wishlist is empty</h2><button className="primary-button" onClick={()=>setPage("shop")}>Discover products</button></div>}</section>;
  if (["about","contact","categories","deals","new-arrivals"].includes(page)) return <InfoPage type={page} setPage={setPage}/>;
  return <HomePage {...{setPage,addToCart,toggleWishlist,wishlist,openProduct}}/>;
}
