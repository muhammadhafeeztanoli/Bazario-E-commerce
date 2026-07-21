import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { demoCategories, demoProducts } from "../data/demoData.js";

const router = Router();

router.get("/", async (req, res) => {
  if (!supabase) {
    const rows = demoCategories.map((item) => ({ ...item, productCount: demoProducts.filter((product) => product.category === item.name).length }));
    return res.json({ data: rows, mode: "demo" });
  }
  const { data, error } = await supabase.from("categories").select("id, name, slug, icon, subtitle, is_active").eq("is_active", true).order("sort_order");
  if (error) throw error;
  res.json({ data });
});

export default router;
