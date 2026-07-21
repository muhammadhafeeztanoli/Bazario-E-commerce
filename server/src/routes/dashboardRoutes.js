import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { demoCustomers, demoOrders, demoProducts } from "../data/demoData.js";
import { requireAdmin } from "../middleware/adminAuth.js";

const router = Router();

router.get("/", requireAdmin, async (req, res) => {
  if (!supabase) {
    return res.json({ data: {
      totalSales: demoOrders.reduce((sum, order) => sum + Number(order.total || 0), 0),
      totalOrders: demoOrders.length,
      totalCustomers: demoCustomers.length,
      totalProducts: demoProducts.length,
    }, mode: "demo" });
  }
  const [{ count: totalProducts }, { count: totalOrders }, { count: totalCustomers }, { data: totals, error }] = await Promise.all([
    supabase.from("products").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("id", { count: "exact", head: true }),
    supabase.from("customers").select("id", { count: "exact", head: true }),
    supabase.from("orders").select("total").neq("status", "Cancelled"),
  ]);
  if (error) throw error;
  res.json({ data: { totalSales: totals.reduce((sum, row) => sum + Number(row.total || 0), 0), totalOrders, totalCustomers, totalProducts } });
});

export default router;
