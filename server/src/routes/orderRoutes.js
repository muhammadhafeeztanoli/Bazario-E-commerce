import { randomUUID } from "node:crypto";
import { Router } from "express";
import { supabase } from "../config/supabase.js";
import { demoOrders } from "../data/demoData.js";
import { requireAdmin } from "../middleware/adminAuth.js";
import { mapOrder } from "../utils/mappers.js";

const router = Router();

router.get("/", requireAdmin, async (req, res) => {
  if (!supabase) return res.json({ data: demoOrders.map(mapOrder), mode: "demo" });
  const { data, error } = await supabase.from("orders").select("*").order("created_at", { ascending: false }).limit(200);
  if (error) throw error;
  res.json({ data: data.map(mapOrder) });
});

router.post("/", async (req, res) => {
  const { customer = {}, items = [], subtotal = 0, shipping = 0, discount = 0, total = 0, paymentMethod = "cash_on_delivery" } = req.body;
  if (!customer.email || !items.length) return res.status(400).json({ message: "Customer email and at least one item are required" });
  const orderNumber = `#BZ${Date.now().toString().slice(-7)}`;
  const orderRow = {
    order_number: orderNumber,
    customer_name: customer.fullName || "Guest Customer",
    customer_email: customer.email,
    customer_phone: customer.phone,
    shipping_address: customer.shippingAddress || {},
    subtotal: Number(subtotal), shipping: Number(shipping), discount: Number(discount), total: Number(total),
    payment_method: paymentMethod, payment_status: "Pending", status: "Confirmed",
  };
  if (!supabase) {
    const row = { id: randomUUID(), ...orderRow, created_at: new Date().toISOString() };
    demoOrders.unshift(row);
    return res.status(201).json({ data: mapOrder(row), mode: "demo" });
  }
  const { data: order, error: orderError } = await supabase.from("orders").insert(orderRow).select().single();
  if (orderError) throw orderError;
  const orderItems = items.map((item) => ({ order_id: order.id, product_id: item.productId, quantity: Number(item.quantity), unit_price: Number(item.unitPrice), total: Number(item.quantity) * Number(item.unitPrice) }));
  const { error: itemError } = await supabase.from("order_items").insert(orderItems);
  if (itemError) {
    await supabase.from("orders").delete().eq("id", order.id);
    throw itemError;
  }
  res.status(201).json({ data: mapOrder(order) });
});

router.patch("/:id", requireAdmin, async (req, res) => {
  const changes = {};
  if (req.body.status) changes.status = req.body.status;
  if (req.body.paymentStatus) changes.payment_status = req.body.paymentStatus;
  if (req.body.trackingNumber) changes.tracking_number = req.body.trackingNumber;
  if (!supabase) {
    const row = demoOrders.find((item) => item.id === req.params.id);
    if (!row) return res.status(404).json({ message: "Order not found" });
    Object.assign(row, changes);
    return res.json({ data: mapOrder(row), mode: "demo" });
  }
  const { data, error } = await supabase.from("orders").update(changes).eq("id", req.params.id).select().single();
  if (error) throw error;
  res.json({ data: mapOrder(data) });
});

export default router;
