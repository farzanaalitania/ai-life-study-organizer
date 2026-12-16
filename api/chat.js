// Vercel serverless function: keeps the Gemini API key on the server.
const MODEL = "gemini-3.8-flash";
const MAX_MESSAGE_LENGTH = 1500;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Gemini is not configured yet. Add GEMINI_API_KEY in Vercel Environment Variables, then redeploy this branch."
    });
  }

  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message || message.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ error: "Please enter a message up to 1,500 characters." });
  }

  const tasks = Array.isArray(req.body?.tasks)
    ? req.body.tasks.slice(0, 20).map((task) => ({
        title: String(task.title || "").slice(0, 160),
        course: String(task.course || "").slice(0, 80),
        due: String(task.due || "").slice(0, 80),
        priority: String(task.priority || "").slice(0, 20),
        done: Boolean(task.done),
      }))
    : [];

  const history = Array.isArray(req.body?.history)
    ? req.body.history.slice(-10).map((item) => ({
        role: item.role === "assistant" ? "assistant" : "user",
        content: String(item.text || "").slice(0, MAX_MESSAGE_LENGTH),
      }))
    : [{ role: "user", content: message }];

  const taskContext = tasks.length
    ? tasks.map((task, index) => `${index + 1}. ${task.title} | Course: ${task.course} | Due: ${task.due} | Priority: ${task.priority} | Completed: ${task.done}`).join("\n")
    : "No task records were provided.";

  const prompt = [
    "You are LifeSync, a supportive study and life planning assistant for a fictional student-mother demo profile.",
    "Use simple, kind, practical language. Keep answers concise and specific.",
    "You may inspect the task list below and suggest a realistic study plan.",
    "Never claim that you changed a task, calendar, email, or external account. You have read-only task context only.",
    "Do not make medical, financial, or emergency decisions. For health concerns, recommend contacting an appropriate healthcare professional.",
    "If dates or deadlines are ambiguous, ask a clarifying question rather than guessing.",
    "",
    "Current demo task list:",
    taskContext,
  ].join("\n");

  const conversation = history.map((item) =>
    `${item.role === "assistant" ? "Assistant" : "User"}: ${item.content}`
  ).join("\\n");

  const input = `${prompt}\\n\\nConversation so far:\\n${conversation}\\n\\nAssistant:`;

  try {
    const upstream = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        model: MODEL,
        input,
        store: false,
      }),
    });

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      console.error("Gemini API error:", upstream.status, result?.error?.message || "Unknown error");
      return res.status(502).json({
        error: upstream.status === 429
          ? "Gemini usage limit reached. Please wait and try again."
          : "Gemini could not complete the request. Check the API key, model access, and quota in Google AI Studio."
      });
    }

    const reply = typeof result.output_text === "string"
      ? result.output_text.trim()
      : (Array.isArray(result.steps) ? result.steps
          .filter((step) => step.type === "model_output")
          .flatMap((step) => Array.isArray(step.content) ? step.content : [])
          .filter((part) => part.type === "text" && typeof part.text === "string")
          .map((part) => part.text)
          .join("\\n")
          .trim() : "");
    if (!reply) {
      return res.status(502).json({ error: "Gemini returned an empty response. Please try asking in a different way." });
    }

    return res.status(200).json({ reply, model: MODEL });
  } catch (error) {
    console.error("LifeSync chat error:", error);
    return res.status(500).json({ error: "The AI service is temporarily unavailable. Please try again." });
  }
}
