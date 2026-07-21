import app from "./app.js";
import { env } from "./config/env.js";
import { hasSupabase } from "./config/supabase.js";

app.listen(env.port, () => {
  console.log(`Bazario API running on port ${env.port} (${hasSupabase ? "Supabase connected" : "demo mode"})`);
});
