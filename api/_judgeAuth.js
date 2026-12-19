import crypto from "node:crypto";

const COOKIE_NAME = "lifesync_judge_session";
const SESSION_SECONDS = 12 * 60 * 60;

export function judgeAuthConfigured() {
  return Boolean(
    process.env.JUDGE_DEMO_USERNAME &&
    process.env.JUDGE_DEMO_PASSWORD &&
    process.env.JUDGE_SESSION_SECRET &&
    process.env.JUDGE_SESSION_SECRET.length >= 32
  );
}

function signature(value) {
  return crypto.createHmac("sha256", process.env.JUDGE_SESSION_SECRET).update(value).digest("base64url");
}

function safeEqual(a, b) {
  const left = crypto.createHash("sha256").update(String(a || "")).digest();
  const right = crypto.createHash("sha256").update(String(b || "")).digest();
  return crypto.timingSafeEqual(left, right);
}

export function createJudgeCookie() {
  const payload = Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + SESSION_SECONDS })).toString("base64url");
  const value = payload + "." + signature(payload);
  return COOKIE_NAME + "=" + value + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + SESSION_SECONDS;
}

export function clearJudgeCookie() {
  return COOKIE_NAME + "=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0";
}

export function verifyJudgeSession(req) {
  if (!judgeAuthConfigured()) return false;
  const cookies = String(req.headers.cookie || "").split(";").map(item => item.trim());
  const entry = cookies.find(item => item.startsWith(COOKIE_NAME + "="));
  if (!entry) return false;
  const value = entry.slice(COOKIE_NAME.length + 1);
  const [payload, suppliedSignature] = value.split(".");
  if (!payload || !suppliedSignature || !safeEqual(signature(payload), suppliedSignature)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return Number.isFinite(data.exp) && data.exp > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function verifyJudgeCredentials(username, password) {
  return judgeAuthConfigured() &&
    safeEqual(username, process.env.JUDGE_DEMO_USERNAME) &&
    safeEqual(password, process.env.JUDGE_DEMO_PASSWORD);
}

export function hasJudgeRequestOrigin(req) {
  const origin = req.headers.origin;
  if (typeof origin !== "string" || !origin) return false;
  const host = String(req.headers["x-forwarded-host"] || req.headers.host || "").split(",")[0].trim().toLowerCase();
  const protocol = String(req.headers["x-forwarded-proto"] || "https").split(",")[0].trim().toLowerCase();
  const sameOrigin = host ? protocol + "://" + host : "";
  return origin === sameOrigin || origin === "https://ai-life-study-organizer.vercel.app";
}
