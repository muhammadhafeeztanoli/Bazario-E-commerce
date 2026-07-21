import { randomUUID } from "node:crypto";
import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { demoCoupons } from "../data/demoData.js";
import { requireAdmin } from "../middleware/adminAuth.js";
import { mapCoupon } from "../utils/mappers.js";

const router = Router();

router.get("/", requireAdmin, async (req, res) => {
  if (!supabase) return res.json({ data: demoCoupons.map(mapCoupon), mode: "demo" });
  const { data, error } = await supabase.from("coupons").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  res.json({ data: data.map(mapCoupon) });
});

router.post("/", requireAdmin, async (req, res) => {
  const row = {
    code: req.body.code?.toUpperCase(), type: req.body.type || "Percentage",
    discount_value: Number(req.body.discountValue || 0), min_spend: Number(req.body.minSpend || 0),
    usage_limit: req.body.usageLimit || null, status: req.body.status || "Active", expires_at: req.body.expiresAt || null,
  };
  if (!row.code) return res.status(400).json({ message: "Coupon code is required" });
  if (!supabase) {
    const saved = { id: randomUUID(), ...row, used_count: 0 };
    demoCoupons.unshift(saved);
    return res.status(201).json({ data: mapCoupon(saved), mode: "demo" });
  }
  const { data, error } = await supabase.from("coupons").insert(row).select().single();
  if (error) throw error;
  res.status(201).json({ data: mapCoupon(data) });
});

router.delete("/:id", requireAdmin, async (req, res) => {
  if (!supabase) {
    const index = demoCoupons.findIndex((item) => item.id === req.params.id);
    if (index >= 0) demoCoupons.splice(index, 1);
    return res.json({ data: { id: req.params.id }, mode: "demo" });
  }
  const { error } = await supabase.from("coupons").delete().eq("id", req.params.id);
  if (error) throw error;
  res.json({ data: { id: req.params.id } });
});

export default router;
