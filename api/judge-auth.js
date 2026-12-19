import crypto from "node:crypto";

const SESSION_COOKIE = "lifesync_judge_session";
const CHALLENGE_COOKIE = "lifesync_judge_challenge";
const SESSION_SECONDS = 12 * 60 * 60;
const CODE_SECONDS = 10 * 60;
const attempts = new Map();

function secret() { return String(process.env.JUDGE_SESSION_SECRET || ""); }
function sign(value) { return crypto.createHmac("sha256", secret()).update(value).digest("base64url"); }
function safeEqual(a, b) {
  const x = crypto.createHash("sha256").update(String(a || "")).digest();
  const y = crypto.createHash("sha256").update(String(b || "")).digest();
  return crypto.timingSafeEqual(x, y);
}
function cookie(name, value, maxAge) {
  return name + "=" + value + "; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=" + maxAge;
}
function clear(name) { return cookie(name, "", 0); }
function token(payload) {
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return encoded + "." + sign(encoded);
}
function readToken(req, name) {
  const pair = String(req.headers.cookie || "").split(";").map(v => v.trim()).find(v => v.startsWith(name + "="));
  if (!pair) return null;
  const [encoded, signature] = pair.slice(name.length + 1).split(".");
  if (!encoded || !signature || !safeEqual(sign(encoded), signature)) return null;
  try {
    const data = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    return data.exp > Math.floor(Date.now() / 1000) ? data : null;
  } catch { return null; }
}
function sameOrigin(req) {
  const origin = req.headers.origin;
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  const proto = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim().toLowerCase();
  return Boolean(origin && (origin === proto + "://" + host || origin === "https://ai-life-study-organizer.vercel.app"));
}
function limited(key, max = 5) {
  const now = Date.now(), item = attempts.get(key);
  if (!item || now - item.start > 10 * 60 * 1000) { attempts.set(key, { start: now, count: 1 }); return false; }
  item.count += 1; return item.count > max;
}
function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");
  const session = readToken(req, SESSION_COOKIE);
  if (req.method === "GET") return res.status(200).json({ authenticated: Boolean(session), email: session?.email || "" });
  if (req.method !== "POST") { res.setHeader("Allow", "GET, POST"); return res.status(405).json({ error: "Method not allowed." }); }
  if (!sameOrigin(req)) return res.status(403).json({ error: "Request origin is not allowed." });
  const body = req.body && typeof req.body === "object" ? req.body : {};
  if (body.action === "logout") {
    res.setHeader("Set-Cookie", [clear(SESSION_COOKIE), clear(CHALLENGE_COOKIE)]);
    return res.status(200).json({ authenticated: false });
  }
  if (!secret() || secret().length < 32) return res.status(503).json({ error: "Judge email sign-in is not configured. Please contact the project owner." });
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  const email = String(body.email || "").trim().toLowerCase();
  if (!validEmail(email)) return res.status(400).json({ error: "Enter a valid email address." });

  if (body.action === "send-code") {
    if (limited("ip:" + ip, 5) || limited("email:" + email, 3)) return res.status(429).json({ error: "Too many verification requests. Please try again in 10 minutes." });
    const apiKey = String(process.env.RESEND_API_KEY || "").trim();
    const from = String(process.env.JUDGE_FROM_EMAIL || "").trim();
    if (!apiKey || !from) return res.status(503).json({ error: "Email delivery is not configured yet. Please contact the project owner." });
    const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
    const challenge = token({ email, codeHash: crypto.createHash("sha256").update(code + secret()).digest("hex"), exp: Math.floor(Date.now() / 1000) + CODE_SECONDS });
    const mail = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        from, to: [email], subject: "Your LifeSync judge sign-in code",
        text: "Your LifeSync judge verification code is " + code + ". It expires in 10 minutes. If you did not request this, you can ignore this email.",
        html: "<div style='font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:24px'><h2>LifeSync judge access</h2><p>Use this one-time code to verify your email address:</p><p style='font-size:30px;font-weight:bold;letter-spacing:8px'>" + code + "</p><p>This code expires in 10 minutes. If you did not request it, ignore this email.</p></div>"
      })
    });
    if (!mail.ok) return res.status(502).json({ error: "Could not send the verification email. Please try again later." });
    res.setHeader("Set-Cookie", cookie(CHALLENGE_COOKIE, challenge, CODE_SECONDS));
    return res.status(200).json({ sent: true });
  }

  if (body.action === "verify-code") {
    if (limited("verify:" + ip, 10)) return res.status(429).json({ error: "Too many attempts. Please request a new code later." });
    const challenge = readToken(req, CHALLENGE_COOKIE);
    const supplied = String(body.code || "").trim();
    const suppliedHash = crypto.createHash("sha256").update(supplied + secret()).digest("hex");
    if (!challenge || challenge.email !== email || !/^\d{6}$/.test(supplied) || !safeEqual(challenge.codeHash, suppliedHash)) {
      return res.status(401).json({ error: "That code is invalid or expired. Request a new code and try again." });
    }
    const signedIn = token({ email, exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS });
    res.setHeader("Set-Cookie", [cookie(SESSION_COOKIE, signedIn, SESSION_SECONDS), clear(CHALLENGE_COOKIE)]);
    return res.status(200).json({ authenticated: true, email });
  }
  return res.status(400).json({ error: "Unknown sign-in action." });
}
