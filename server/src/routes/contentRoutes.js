import { Router } from "express";
import { supabase } from "../config/supabase.js";

const router = Router();

router.post("/messages", async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ message: "Name, email and message are required" });
  if (!supabase) return res.status(201).json({ data: { received: true }, mode: "demo" });
  const { data, error } = await supabase.from("messages").insert({ name, email, subject, message }).select("id, created_at").single();
  if (error) throw error;
  res.status(201).json({ data });
});

router.post("/subscribers", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email is required" });
  if (!supabase) return res.status(201).json({ data: { email }, mode: "demo" });
  const { data, error } = await supabase.from("subscribers").upsert({ email }, { onConflict: "email" }).select("email").single();
  if (error) throw error;
  res.status(201).json({ data });
});

export default router;
