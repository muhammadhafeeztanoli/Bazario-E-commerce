import { Router } from "express";
import { supabase } from "../config/supabase.js";

const router = Router();

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Email and password are required" });
  if (!supabase) return res.status(503).json({ message: "Configure Supabase before using admin sign-in" });

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return res.status(401).json({ message: error.message });

  const { data: admin } = await supabase
    .from("admins")
    .select("id, full_name, email, role, is_active")
    .eq("id", data.user.id)
    .maybeSingle();
  if (!admin?.is_active) return res.status(403).json({ message: "This account is not an active administrator" });

  res.json({ data: { token: data.session.access_token, user: admin } });
});

export default router;
