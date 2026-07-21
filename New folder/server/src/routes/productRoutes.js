import { randomUUID } from "node:crypto";
import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { demoCategories, demoProducts } from "../data/demoData.js";
import { requireAdmin } from "../middleware/adminAuth.js";
import { mapProduct } from "../utils/mappers.js";

const router = Router();

const toRow = async (body) => {
  let categoryId = body.categoryId || null;
  if (!categoryId && body.category && supabase) {
    const { data } = await supabase.from("categories").select("id").eq("name", body.category).maybeSingle();
    categoryId = data?.id || null;
  }
  return {
    name: body.name,
    subtitle: body.subtitle || body.shortDescription,
    short_description: body.shortDescription,
    description: body.description,
    category_id: categoryId,
    brand: body.brand,
    sku: body.sku,
    price: Number(body.price),
    cost: Number(body.cost || 0),
    compare_price: Number(body.comparePrice || body.price),
    stock: Number(body.stock || 0),
    unit: body.unit || "piece",
    label: body.label || "New",
    image_url: body.imageUrl || "/assets/hero-products.png",
    image_position: body.imagePosition || "center",
    is_featured: Boolean(body.isFeatured),
    is_active: body.isActive !== false,
  };
};

router.get("/", async (req, res) => {
  if (!supabase) return res.json({ data: demoProducts.map(mapProduct), mode: "demo" });
  const categoryJoin = req.query.category ? "*, categories!inner(name, slug)" : "*, categories(name)";
  let query = supabase.from("products").select(categoryJoin).order("created_at", { ascending: false });
  if (req.query.admin !== "true") query = query.eq("is_active", true);
  if (req.query.category) query = query.eq("categories.slug", req.query.category);
  const { data, error } = await query;
  if (error) throw error;
  res.json({ data: data.map(mapProduct) });
});

router.get("/:id", async (req, res) => {
  if (!supabase) {
    const row = demoProducts.find((item) => item.id === req.params.id);
    return row ? res.json({ data: mapProduct(row) }) : res.status(404).json({ message: "Product not found" });
  }
  const { data, error } = await supabase.from("products").select("*, categories(name)").eq("id", req.params.id).maybeSingle();
  if (error) throw error;
  if (!data) return res.status(404).json({ message: "Product not found" });
  res.json({ data: mapProduct(data) });
});

router.post("/", requireAdmin, async (req, res) => {
  if (!req.body.name || !req.body.sku || req.body.price === undefined) {
    return res.status(400).json({ message: "Name, SKU and price are required" });
  }
  if (!supabase) {
    const category = demoCategories.find((item) => item.name === req.body.category)?.name || req.body.category;
    const row = { id: randomUUID(), ...(await toRow(req.body)), category, compare_price: Number(req.body.comparePrice || req.body.price), created_at: new Date().toISOString() };
    demoProducts.unshift(row);
    return res.status(201).json({ data: mapProduct(row), mode: "demo" });
  }
  const { data, error } = await supabase.from("products").insert(await toRow(req.body)).select("*, categories(name)").single();
  if (error) throw error;
  res.status(201).json({ data: mapProduct(data) });
});

router.patch("/:id", requireAdmin, async (req, res) => {
  if (!supabase) {
    const index = demoProducts.findIndex((item) => item.id === req.params.id);
    if (index < 0) return res.status(404).json({ message: "Product not found" });
    demoProducts[index] = { ...demoProducts[index], ...(await toRow({ ...mapProduct(demoProducts[index]), ...req.body })) };
    return res.json({ data: mapProduct(demoProducts[index]), mode: "demo" });
  }
  const { data: current, error: currentError } = await supabase.from("products").select("*, categories(name)").eq("id", req.params.id).maybeSingle();
  if (currentError) throw currentError;
  if (!current) return res.status(404).json({ message: "Product not found" });
  const { data, error } = await supabase.from("products").update(await toRow({ ...mapProduct(current), ...req.body })).eq("id", req.params.id).select("*, categories(name)").single();
  if (error) throw error;
  res.json({ data: mapProduct(data) });
});

router.delete("/:id", requireAdmin, async (req, res) => {
  if (!supabase) {
    const index = demoProducts.findIndex((item) => item.id === req.params.id);
    if (index < 0) return res.status(404).json({ message: "Product not found" });
    demoProducts.splice(index, 1);
    return res.json({ data: { id: req.params.id }, mode: "demo" });
  }
  const { error } = await supabase.from("products").delete().eq("id", req.params.id);
  if (error) throw error;
  res.json({ data: { id: req.params.id } });
});

export default router;
