import { getSupabase, hasSession } from "../_lib/google.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed." });
  if (!hasSession(req)) return res.status(200).json({ connected: false });
  try {
    const { data, error } = await getSupabase().from("google_oauth_tokens").select("id").eq("id", "primary").maybeSingle();
    if (error) throw error;
    return res.status(200).json({ connected: Boolean(data) });
  } catch {
    return res.status(503).json({ connected: false, error: "Could not check Gmail connection." });
  }
}
