import { getOAuthClient, getSupabase, encryptToken, makeSession, cookieOptions, parseCookies } from "../../_lib/google.js";

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).send("Method not allowed.");
  const cookies = parseCookies(req);
  res.setHeader("Set-Cookie", [
    "lifesync_google_state=; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=0",
    cookieOptions("", 0)
  ]);
  if (req.query.error) return res.redirect(302, "/?gmail=denied");
  if (!req.query.code || !req.query.state || !cookies.lifesync_google_state || req.query.state !== cookies.lifesync_google_state) {
    return res.status(400).send("Google sign-in could not be verified. Please try connecting again.");
  }
  try {
    const auth = getOAuthClient();
    const { tokens } = await auth.getToken(String(req.query.code));
    if (!tokens.refresh_token) {
      return res.status(400).send("Google did not provide a refresh token. Remove LifeSync access from your Google Account and connect again.");
    }
    const supabase = getSupabase();
    const { error } = await supabase.from("google_oauth_tokens").upsert({
      id: "primary",
      refresh_token_encrypted: encryptToken(tokens.refresh_token),
      updated_at: new Date().toISOString()
    });
    if (error) throw error;
    res.setHeader("Set-Cookie", cookieOptions(makeSession(), 86400));
    return res.redirect(302, "/?gmail=connected");
  } catch (error) {
    return res.status(500).send("Gmail connection failed. Check the server configuration and try again.");
  }
}
