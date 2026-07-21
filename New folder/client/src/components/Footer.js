"use client";

import { Facebook, Instagram, Send, Twitter } from "lucide-react";
import { useState } from "react";
import Brand from "./Brand";
import { storeApi } from "../services/api";

export default function Footer({ setPage }) {
  const [email,setEmail]=useState("");
  const [subscribed,setSubscribed]=useState(false);
  const links = {
    Shop: ["All Products", "New Arrivals", "Best Sellers", "Deals"],
    Categories: ["Fashion", "Electronics", "Beauty", "Home & Living"],
    "Customer Service": ["Help Center", "Shipping & Delivery", "Returns & Refunds", "Order Tracking"],
    Company: ["About Us", "Careers", "Blog", "Contact"],
  };
  const go = (item) => {
    if (item === "Order Tracking") setPage("tracking");
    else if (item === "About Us") setPage("about");
    else if (item === "Contact") setPage("contact");
    else if (item === "Deals") setPage("deals");
    else if (item === "New Arrivals") setPage("new-arrivals");
    else setPage("shop");
    window.scrollTo(0, 0);
  };
  const subscribe=async(event)=>{event.preventDefault();await storeApi.subscribe(email);setSubscribed(true);setEmail("")};
  return <footer className="site-footer"><div className="footer-main"><div className="footer-brand"><Brand onClick={()=>setPage("home")}/><p>Premium products. Honest prices.<br/>Happy customers.</p><div><button><Facebook size={16}/></button><button><Instagram size={16}/></button><button><Twitter size={16}/></button></div></div>{Object.entries(links).map(([title,items])=><div className="footer-column" key={title}><b>{title}</b>{items.map(item=><button key={item} onClick={()=>go(item)}>{item}</button>)}</div>)}<div className="newsletter"><b>Newsletter</b><p>{subscribed?"You’re subscribed — welcome to Bazario!":"Get the latest updates on new products and upcoming sales."}</p><form onSubmit={subscribe}><label><input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address"/><button aria-label="Subscribe"><Send size={16}/></button></label></form></div></div><div className="footer-bottom"><span>© 2026 Bazario. All rights reserved.</span><div><button>Privacy Policy</button><button>Terms of Service</button><button>Cookie Policy</button></div><b>VISA &nbsp; PayPal &nbsp; G Pay</b></div></footer>;
}
