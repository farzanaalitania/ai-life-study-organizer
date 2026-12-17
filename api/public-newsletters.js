export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.status(410).json({
    error: "This endpoint has been permanently retired.",
    code: "PUBLIC_NEWSLETTERS_DISABLED"
  });
}
