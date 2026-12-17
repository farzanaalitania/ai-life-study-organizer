import { getSupabase, hasSession, decryptToken, gmailClient } from "../_lib/google.js";

function decodeBody(data) {
  if (!data) return "";
  try {
    return Buffer.from(data.replace(/-/g, "+").replace(/_/g, "/"), "base64").toString("utf8");
  } catch {
    return "";
  }
}

function collectPlainText(part) {
  if (!part) return "";
  let text = "";
  if (part.mimeType === "text/plain" && part.body?.data) {
    text += decodeBody(part.body.data) + "\n";
  }
  for (const child of part.parts || []) text += collectPlainText(child);
  return text;
}

function header(message, name) {
  return message.payload?.headers?.find((item) => item.name?.toLowerCase() === name.toLowerCase())?.value || "";
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }
  if (!hasSession(req)) return res.status(401).json({ error: "Connect Gmail to view newsletters." });

  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from("google_oauth_tokens")
      .select("refresh_token_encrypted")
      .eq("id", "primary")
      .maybeSingle();
    if (error) throw error;
    if (!data?.refresh_token_encrypted) {
      return res.status(401).json({ error: "Gmail is not connected." });
    }

    const gmail = gmailClient(decryptToken(data.refresh_token_encrypted));
    const listed = await gmail.users.messages.list({
      userId: "me",
      q: "newer_than:180d unsubscribe",
      maxResults: 15
    });

    const ids = (listed.data.messages || []).map((item) => item.id).filter(Boolean);
    const messages = await Promise.all(ids.map(async (id) => {
      const result = await gmail.users.messages.get({
        userId: "me",
        id,
        format: "full"
      });
      const message = result.data;
      const plainText = collectPlainText(message.payload).replace(/\r/g, "").trim();
      return {
        id: message.id,
        threadId: message.threadId,
        subject: header(message, "Subject") || "(No subject)",
        from: header(message, "From"),
        date: header(message, "Date"),
        receivedAt: message.internalDate ? new Date(Number(message.internalDate)).toISOString() : null,
        snippet: message.snippet || "",
        content: (plainText || message.snippet || "").slice(0, 10000),
        originalUrl: "https://mail.google.com/mail/u/0/#all/" + encodeURIComponent(message.id)
      };
    }));

    return res.status(200).json({
      source: "Gmail",
      readOnly: true,
      count: messages.length,
      messages
    });
  } catch (error) {
    return res.status(502).json({ error: "Could not read newsletter emails. Check the Gmail connection and try again." });
  }
}
