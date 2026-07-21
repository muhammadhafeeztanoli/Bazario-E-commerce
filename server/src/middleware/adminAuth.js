import { env } from "../config/env.js";
import { supabase } from "../config/supabase.js";

export async function requireAdmin(req, res, next) {
  if (!env.requireAdminAuth) return next();
  const token = req.headers.authorization?.replace(/^Bearer\s+/i, "");
  if (!token || !supabase) return res.status(401).json({ message: "Admin sign-in required" });

  const { data: authData, error: authError } = await supabase.auth.getUser(token);
  if (authError || !authData.user) return res.status(401).json({ message: "Invalid or expired session" });

  const { data: admin } = await supabase
    .from("admins")
    .select("id, role, is_active")
    .eq("id", authData.user.id)
    .eq("is_active", true)
    .maybeSingle();
  if (!admin) return res.status(403).json({ message: "This account is not an active administrator" });
  req.admin = admin;
  next();
}
