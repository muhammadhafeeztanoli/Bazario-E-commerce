"use client";

import { ShoppingBag } from "lucide-react";

export default function Brand({ compact = false, onClick }) {
  return (
    <button className={`brand ${compact ? "brand-compact" : ""}`} onClick={onClick} aria-label="Go to Bazario home">
      <span className="brand-mark"><ShoppingBag size={compact ? 14 : 17} strokeWidth={2.5} /></span>
      <span>Bazario</span>
    </button>
  );
}
