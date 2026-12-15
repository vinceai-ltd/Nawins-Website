import { createClient } from "@supabase/supabase-js";

const url = process.env.VITE_SUPABASE_URL;
const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!url || !key) {
  console.error("Set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in .env.local.");
  process.exit(1);
}

const supabase = createClient(url, key);
const title = "Nawins connection check";
const { data, error } = await supabase
  .from("todos")
  .select("title")
  .eq("title", title)
  .single();

if (error || data?.title !== title) {
  console.error("Supabase connection check failed.", error?.code ?? "Missing test row");
  process.exit(1);
}

console.log("Supabase connection verified with the publishable key.");
