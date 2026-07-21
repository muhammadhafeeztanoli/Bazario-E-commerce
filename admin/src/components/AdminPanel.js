"use client";

import {
  BadgePercent, BarChart3, Bell, Boxes, ChevronDown, ChevronLeft, ChevronRight, CircleDollarSign,
  ClipboardList, Cog, Eye, Gift, Image, LayoutDashboard, Menu, Package, Pencil, Plus, Search,
  Settings, ShoppingBag, Star, Store, Tag, TicketPercent, Trash2, TrendingUp,
  Users, X,
} from "lucide-react";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import { coupons, customers, formatPrice, orders, products } from "../data/products";
import { adminApi } from "../services/api";

const nav = [
  ["Dashboard", LayoutDashboard], ["Products", Package], ["Orders", ClipboardList], ["Customers", Users],
  ["Categories", Boxes], ["Brands", Tag], ["Coupons", TicketPercent], ["Deals", BadgePercent],
  ["Banners", Image], ["Reviews", Star], ["Reports", BarChart3], ["Settings", Settings],
];

function Sidebar({ active, setActive, setPage, open, setOpen }) {
  return <aside className={`admin-sidebar ${open ? "open" : ""}`}><div className="sidebar-head"><Brand compact onClick={()=>setActive("Dashboard")}/><button onClick={()=>setOpen(false)}><X/></button></div><nav>{nav.map(([name,Icon])=><button key={name} className={active===name?"active":""} onClick={()=>{setActive(name);setOpen(false)}}><Icon size={17}/><span>{name}</span>{name==="Products"&&<ChevronRight size={13}/>}</button>)}</nav><div className="admin-user"><span>JA</span><div><b>John Admin</b><small>Super Admin</small></div><ChevronDown size={14}/></div><button className="back-store" onClick={()=>setPage("home")}><Store size={16}/> View storefront</button></aside>;
}

function AdminTopbar({ title, setOpen }) {
  return <header className="admin-topbar"><button className="admin-menu" onClick={()=>setOpen(true)}><Menu/></button><div><h1>{title}</h1><small>Welcome back, here’s what’s happening today.</small></div><label><Search size={16}/><input placeholder="Search here..."/></label><button><Bell size={18}/><i></i></button><button><Cog size={18}/></button><span className="top-avatar">JA</span></header>;
}

const statusClass = (status) => status.toLowerCase().replace(" ", "-");

function DataTable({ headers, rows }) {
  return <div className="admin-table-wrap"><table className="admin-table"><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows}</tbody></table><div className="table-footer"><span>Showing 1 to 8 of 120 results</span><div><button><ChevronLeft size={14}/></button><button className="active">1</button><button>2</button><button>3</button><button>…</button><button>15</button><button><ChevronRight size={14}/></button></div></div></div>;
}

function StatCards({ report = false }) {
  const stats = report ? [["Total Sales","$48,589.20","+15.6%",CircleDollarSign],["Total Orders","1,248","+12.4%",ShoppingBag],["Total Customers","356","+8.3%",Users],["Average Order Value","$89.20","+5.2%",TrendingUp]] : [["Total Sales","$48,589.20","+15.6%",CircleDollarSign],["Total Orders","1,248","+12.4%",ShoppingBag],["Total Customers","3,569","+8.3%",Users],["Visitors","12,658","+10.2%",Eye]];
  return <div className="stat-cards">{stats.map(([label,value,delta,Icon])=><article key={label}><div><p>{label}</p><b>{value}</b><small>{delta} <span>vs last week</span></small></div><i><Icon size={20}/></i></article>)}</div>;
}

function LineChart({ tall = false }) {
  return <div className={`line-chart ${tall?"tall":""}`}><div className="chart-lines"><i style={{bottom:"18%"}}></i><i style={{bottom:"42%"}}></i><i style={{bottom:"66%"}}></i><i style={{bottom:"90%"}}></i></div><svg viewBox="0 0 600 220" preserveAspectRatio="none"><defs><linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6d3df5" stopOpacity=".28"/><stop offset="1" stopColor="#6d3df5" stopOpacity="0"/></linearGradient></defs><path className="area" d="M0,182 L65,154 L125,130 L185,112 L245,77 L305,137 L365,104 L425,62 L485,27 L545,92 L600,126 L600,220 L0,220 Z"/><polyline points="0,182 65,154 125,130 185,112 245,77 305,137 365,104 425,62 485,27 545,92 600,126"/><g>{[[0,182],[65,154],[125,130],[185,112],[245,77],[305,137],[365,104],[425,62],[485,27],[545,92],[600,126]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="5"/>)}</g></svg><div className="chart-labels"><span>May 12</span><span>May 14</span><span>May 16</span><span>May 18</span><span>May 20</span></div></div>;
}

function Donut({ report = false }) {
  return <div className="donut-wrap"><div className="donut" style={{background: report?"conic-gradient(#673de6 0 45%, #f4a340 45% 70%, #1fb8a7 70% 85%, #ea6f67 85% 95%, #dfe3ec 95%)":"conic-gradient(#673de6 0 45%, #2eb4b2 45% 70%, #f5a340 70% 90%, #ef6767 90%)"}}><i></i></div><div className="donut-legend">{(report?[["Electronics","45%"],["Fashion","25%"],["Home & Living","15%"],["Beauty","10%"],["Others","5%"]]:[["Delivered","45%"],["Processing","25%"],["Confirmed","20%"],["Cancelled","10%"]]).map(([l,n],i)=><p key={l}><i className={`c${i}`}></i><span>{l}</span><b>{n}</b></p>)}</div></div>;
}

function Dashboard({ setActive, productRows = products, orderRows = orders }) {
  return <><div className="dashboard-actions"><div></div><button>May 12, 2026 - May 19, 2026 <ChevronDown size={14}/></button></div><StatCards/><div className="dashboard-grid"><article className="panel sales-panel"><div className="panel-title"><b>Sales Overview</b><select><option>This Week</option></select></div><LineChart/></article><article className="panel top-products"><div className="panel-title"><b>Top Selling Products</b><button onClick={()=>setActive("Products")}>View All</button></div>{productRows.slice(0,5).map(p=><div key={p.id}><img src={p.image || p.imageUrl || "/assets/hero-products.png"} alt=""/><span><b>{p.name}</b><small>{Number(p.stock || 0)*4} sold</small></span><strong>{formatPrice(Number(p.price || 0)*8)}</strong></div>)}</article><article className="panel recent-orders"><div className="panel-title"><b>Recent Orders</b><button onClick={()=>setActive("Orders")}>View All Orders</button></div>{orderRows.slice(0,4).map(o=><div key={o.id}><b>{o.orderNumber || o.id}</b><span>{o.date || new Date(o.createdAt || Date.now()).toLocaleDateString()}</span><strong>{formatPrice(Number(o.total || 0))}</strong><em className={statusClass(o.status)}>{o.status}</em></div>)}</article><article className="panel order-status"><b>Order Status</b><Donut/></article><article className="panel revenue"><b>Revenue Overview</b><h2>$48,589.20</h2><small>+15.0% vs last week</small><div className="bars">{[4,6,3,8,5,10,9,12,7,13,9,15].map((h,i)=><i key={i} style={{height:h*3}}></i>)}</div></article></div></>;
}

function ProductsPage({ setActive, productRows, onDelete }) {
  return <><div className="admin-actionbar"><label><Search size={15}/><input placeholder="Search products..."/></label><select><option>All Categories</option></select><select><option>All Status</option></select><button onClick={()=>setActive("Add Product")}><Plus size={15}/> Add Product</button></div><DataTable headers={["Product","SKU","Category","Price","Stock","Status","Actions"]} rows={productRows.map(p=><tr key={p.id}><td><div className="table-product"><img src={p.image || p.imageUrl || "/assets/hero-products.png"} alt=""/><b>{p.name}</b></div></td><td>{p.sku}</td><td>{p.category}</td><td>{formatPrice(Number(p.price || 0))}</td><td>{p.stock}</td><td><em className={p.isActive === false ? "inactive" : "active"}>{p.isActive === false ? "Inactive" : "Active"}</em></td><td><div className="table-actions"><button title="Edit"><Pencil size={14}/></button><button title="View"><Eye size={14}/></button><button className="danger" title="Delete" onClick={()=>onDelete(p.id)}><Trash2 size={14}/></button></div></td></tr>)}/></>;
}

function AddProduct({ setActive, onSave }) {
  const [enabled,setEnabled]=useState(true);
  const [form,setForm]=useState({name:"",category:"Electronics",brand:"",sku:"",price:"",cost:"",comparePrice:"",stock:"",unit:"piece",shortDescription:"",description:"",label:"New",imageUrl:"/assets/hero-products.png"});
  const field=(name)=>(event)=>setForm(current=>({...current,[name]:event.target.value}));
  const submit=async(event)=>{event.preventDefault();await onSave({...form,isActive:enabled,price:Number(form.price),cost:Number(form.cost||0),comparePrice:Number(form.comparePrice||form.price),stock:Number(form.stock||0)});setActive("Products")};
  return <div className="add-product-page"><div className="form-tabs"><button className="active">General Info</button><button>Images</button><button>Variants</button><button>SEO</button><button>Shipping</button></div><form onSubmit={submit}><div className="form-main"><div className="form-grid"><label className="wide">Product Name *<input required value={form.name} onChange={field("name")} placeholder="Enter product name"/></label><label>Category *<select value={form.category} onChange={field("category")}><option>Electronics</option><option>Fashion</option><option>Beauty</option><option>Home & Living</option><option>Gifts</option></select></label><label>Brand<input value={form.brand} onChange={field("brand")} placeholder="Enter brand"/></label><label>SKU *<input required value={form.sku} onChange={field("sku")} placeholder="Enter SKU"/></label><label>Price *<input required type="number" min="0" step="0.01" value={form.price} onChange={field("price")} placeholder="Enter price"/></label><label>Cost *<input type="number" min="0" step="0.01" value={form.cost} onChange={field("cost")} placeholder="0.00"/></label><label>Compare Price<input type="number" min="0" step="0.01" value={form.comparePrice} onChange={field("comparePrice")} placeholder="Enter compare price"/></label><label>Stock Quantity *<input required type="number" min="0" value={form.stock} onChange={field("stock")} placeholder="Enter stock quantity"/></label><label>Unit<select value={form.unit} onChange={field("unit")}><option value="piece">Piece</option><option value="set">Set</option><option value="pair">Pair</option></select></label><label className="wide">Image URL<input value={form.imageUrl} onChange={field("imageUrl")} placeholder="https://..."/></label><label className="wide">Short Description *<textarea required rows="4" value={form.shortDescription} onChange={field("shortDescription")} placeholder="Enter short description"/></label><label className="wide">Full Description<div className="editor"><span>B I U &nbsp; ≡ &nbsp; ⛓</span><textarea rows="7" value={form.description} onChange={field("description")} placeholder="Enter full description"/></div></label></div></div><aside className="form-side"><label>Status<div className="switch-row"><span>{enabled?"Active":"Inactive"}</span><button type="button" className={`switch ${enabled?"on":""}`} onClick={()=>setEnabled(!enabled)}><i></i></button></div></label><label>Featured Product<div className="switch-row"><span>No</span><button type="button" className="switch"><i></i></button></div></label><label>Product Label<select value={form.label} onChange={field("label")}><option>New</option><option>Sale</option><option>Best Selling</option></select><small>e.g. New, Sale, Best Selling</small></label><label>Publish Date<input type="date"/></label></aside><div className="form-footer"><button type="button" onClick={()=>setActive("Products")}>Cancel</button><button type="submit">Save Product</button></div></form></div>;
}

function OrdersPage({ orderRows = orders }) {
  return <><div className="admin-actionbar"><label><Search size={15}/><input placeholder="Search orders..."/></label><select><option>All Status</option></select><select><option>All Payment</option></select><select><option>May 12, 2026 - May 19, 2026</option></select></div><DataTable headers={["Order ID","Customer","Date","Total","Payment","Status","Actions"]} rows={orderRows.map(o=><tr key={o.id}><td><b className="purple">{o.orderNumber || o.id}</b></td><td>{o.customer || o.customerName || "Guest Customer"}</td><td>{o.date || new Date(o.createdAt || Date.now()).toLocaleDateString()}</td><td>{formatPrice(Number(o.total || 0))}</td><td>{o.payment || o.paymentMethod || "COD"}</td><td><em className={statusClass(o.status)}>{o.status}</em></td><td><button><Eye size={14}/></button></td></tr>)}/></>;
}

function CustomersPage({ customerRows = customers }) {
  return <><div className="admin-actionbar"><label><Search size={15}/><input placeholder="Search customers..."/></label><span></span><select><option>All Status</option></select><button><Plus size={15}/> Add Customer</button></div><DataTable headers={["Customer","Email","Orders","Spent","Status","Actions"]} rows={customerRows.map((c)=><tr key={c.id || c.email}><td><div className="table-customer"><span>{(c.name || c.fullName || "Guest").split(" ").map(n=>n[0]).join("")}</span><b>{c.name || c.fullName || "Guest"}</b></div></td><td>{c.email}</td><td>{c.orders || c.orderCount || 0}</td><td>{formatPrice(Number(c.spent || c.totalSpent || 0))}</td><td><em className={statusClass(c.status || "Active")}>{c.status || "Active"}</em></td><td><div className="table-actions"><button><Pencil size={14}/></button><button className="danger"><Trash2 size={14}/></button></div></td></tr>)}/></>;
}

function CouponsPage({ couponRows = coupons }) {
  return <><div className="admin-actionbar"><label><Search size={15}/><input placeholder="Search coupons..."/></label><span></span><span></span><button><Plus size={15}/> Add Coupon</button></div><DataTable headers={["Coupon Code","Type","Discount","Min. Spend","Usage","Status","Actions"]} rows={couponRows.map(c=><tr key={c.id || c.code}><td><b>{c.code}</b></td><td>{c.type}</td><td>{c.discount || `${c.discountValue}%`}</td><td>{c.min || formatPrice(Number(c.minSpend || 0))}</td><td>{c.usage || `${c.usedCount || 0} / ${c.usageLimit || "∞"}`}</td><td><em className={statusClass(c.status || "Active")}>{c.status || "Active"}</em></td><td><div className="table-actions"><button><Pencil size={14}/></button><button><Trash2 size={14}/></button></div></td></tr>)}/></>;
}

function ReportsPage() {
  return <><div className="report-tabs"><button className="active">Sales Report</button><button>Orders Report</button><button>Customers Report</button><button>Products Report</button><span></span><select><option>This Month</option></select><button>Export</button></div><StatCards report/><div className="reports-grid"><article className="panel"><div className="panel-title"><b>Sales Overview</b></div><LineChart tall/></article><article className="panel"><div className="panel-title"><b>Top Categories</b></div><Donut report/></article></div></>;
}

function SettingsPage() {
  return <div className="settings-page"><div className="settings-tabs"><button className="active">General</button><button>Store</button><button>Payment</button><button>Shipping</button><button>Email</button><button>SEO</button><button>Social Media</button></div><form onSubmit={e=>e.preventDefault()}><section><h3>Store Information</h3><label>Store Name<input defaultValue="Bazario"/></label><label>Store Email<input defaultValue="support@bazario.com"/></label><label>Store Phone<input defaultValue="+1 202 555 0142"/></label><label>Store Address<textarea defaultValue="123 Commerce Street, San Francisco, CA 94107, United States"/></label><label>Currency<select><option>USD ($)</option></select></label><label>Timezone<select><option>(GMT-08:00) Pacific Time</option></select></label></section><section><h3>Store Logo</h3><div className="logo-upload"><Brand/><button>Upload</button></div><h3>Favicon</h3><div className="favicon-upload"><span><ShoppingBag/></span><button>Upload</button></div><label>Store Description<textarea rows="6" defaultValue="Bazario is a modern e-commerce store offering premium products across electronics, fashion, beauty and home & living."/></label></section><div className="settings-save"><button>Save Changes</button></div></form></div>;
}

function GenericPage({ active }) {
  const Icon = nav.find(x=>x[0]===active)?.[1] || Gift;
  return <div className="generic-admin"><Icon size={52}/><h2>{active} management</h2><p>This workspace is ready for your {active.toLowerCase()} data, filters and actions.</p><button><Plus size={16}/> Add {active.replace(/s$/,"")}</button></div>;
}

export default function AdminPanel({ setPage }) {
  const [active,setActive]=useState("Dashboard");
  const [open,setOpen]=useState(false);
  const [productRows,setProductRows]=useState(products);
  const [orderRows,setOrderRows]=useState(orders);
  const [customerRows,setCustomerRows]=useState(customers);
  const [couponRows,setCouponRows]=useState(coupons);
  const [notice,setNotice]=useState("");
  useEffect(()=>{Promise.all([adminApi.products(),adminApi.orders(),adminApi.customers(),adminApi.coupons()]).then(([p,o,c,cp])=>{if(p.length)setProductRows(p);if(o.length)setOrderRows(o);if(c.length)setCustomerRows(c);if(cp.length)setCouponRows(cp);setNotice("Live data connected")}).catch(()=>setNotice("Demo data — start the API to enable live updates"))},[]);
  const saveProduct=async(product)=>{const saved=await adminApi.createProduct(product);setProductRows(rows=>[saved,...rows]);setNotice("Product saved to Supabase")};
  const deleteProduct=async(id)=>{if(!window.confirm("Delete this product?"))return;await adminApi.deleteProduct(id);setProductRows(rows=>rows.filter(item=>item.id!==id));setNotice("Product deleted")};
  let view=<Dashboard setActive={setActive} productRows={productRows} orderRows={orderRows}/>;
  if(active==="Products")view=<ProductsPage setActive={setActive} productRows={productRows} onDelete={deleteProduct}/>;
  else if(active==="Add Product")view=<AddProduct setActive={setActive} onSave={saveProduct}/>;
  else if(active==="Orders")view=<OrdersPage orderRows={orderRows}/>;
  else if(active==="Customers")view=<CustomersPage customerRows={customerRows}/>;
  else if(active==="Coupons")view=<CouponsPage couponRows={couponRows}/>;
  else if(active==="Reports")view=<ReportsPage/>;
  else if(active==="Settings")view=<SettingsPage/>;
  else if(active!=="Dashboard")view=<GenericPage active={active}/>;
  return <div className="admin-shell"><Sidebar {...{active,setActive,setPage,open,setOpen}}/><div className="admin-main"><AdminTopbar title={active} setOpen={setOpen}/><main className="admin-content">{notice&&<div className="connection-notice">{notice}</div>}{view}</main></div></div>;
}
