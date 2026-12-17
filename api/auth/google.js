import crypto from "node:crypto";
import { getOAuthClient, parseCookies } from "../_lib/google.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed." });
  try {
    const state = crypto.randomBytes(24).toString("base64url");
    const auth = getOAuthClient();
    const url = auth.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      include_granted_scopes: true,
      scope: ["https://www.googleapis.com/auth/gmail.readonly"]
    });
    res.setHeader("Set-Cookie", `lifesync_google_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=600`);
    return res.redirect(302, url + (url.includes("?") ? "&" : "?") + "state=" + encodeURIComponent(state));
  } catch (error) {
    return res.status(503).json({ error: error.message || "Google connection is not configured." });
  }
}
