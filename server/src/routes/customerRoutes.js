import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { demoCustomers } from "../data/demoData.js";
import { requireAdmin } from "../middleware/adminAuth.js";
import { mapCustomer } from "../utils/mappers.js";

const router = Router();

router.get("/", requireAdmin, async (req, res) => {
  if (!supabase) return res.json({ data: demoCustomers.map(mapCustomer), mode: "demo" });
  const { data, error } = await supabase.from("customer_stats").select("*").order("total_spent", { ascending: false });
  if (error) throw error;
  res.json({ data: data.map(mapCustomer) });
});

export default router;
