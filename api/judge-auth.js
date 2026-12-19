import {
  clearJudgeCookie,
  createJudgeCookie,
  hasJudgeRequestOrigin,
  judgeAuthConfigured,
  verifyJudgeCredentials,
  verifyJudgeSession
} from "./_judgeAuth.js";

const attempts = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || now - current.start > 10 * 60 * 1000) {
    attempts.set(ip, { start: now, count: 1 });
    return false;
  }
  current.count += 1;
  return current.count > 8;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("Pragma", "no-cache");

  if (req.method === "GET") {
    return res.status(200).json({
      configured: judgeAuthConfigured(),
      authenticated: verifyJudgeSession(req)
    });
  }

  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  if (!hasJudgeRequestOrigin(req)) return res.status(403).json({ error: "Request origin is not allowed." });

  const body = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : {};
  if (body.action === "logout") {
    res.setHeader("Set-Cookie", clearJudgeCookie());
    return res.status(200).json({ authenticated: false });
  }

  if (!judgeAuthConfigured()) {
    return res.status(503).json({ error: "Judge login is not configured yet. Add the three JUDGE environment variables in Vercel." });
  }

  const forwarded = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown");
  const ip = forwarded.split(",")[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ error: "Too many login attempts. Please wait 10 minutes." });

  const username = typeof body.username === "string" ? body.username.slice(0, 100) : "";
  const password = typeof body.password === "string" ? body.password.slice(0, 200) : "";
  if (!verifyJudgeCredentials(username, password)) {
    return res.status(401).json({ error: "The username or password is incorrect." });
  }

  res.setHeader("Set-Cookie", createJudgeCookie());
  return res.status(200).json({ authenticated: true });
}
