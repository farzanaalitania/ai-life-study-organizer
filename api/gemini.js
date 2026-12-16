// Vercel serverless function: Gemini API key stays on the server.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "Gemini is not configured yet. Add GEMINI_API_KEY in Vercel Project Settings, then redeploy."
    });
  }

  const { messages, tasks } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Please enter a message." });
  }

  const safeMessages = messages.slice(-10).filter((item) =>
    item && ["user", "assistant"].includes(item.role) &&
    typeof item.text === "string" && item.text.trim()
  );

  if (!safeMessages.length) {
    return res.status(400).json({ error: "No valid messages were provided." });
  }

  const currentDate = new Date().toISOString().slice(0, 10);

  const taskSummary = Array.isArray(tasks)
    ? tasks.slice(0, 30).map((task) =>
        `- ${String(task.title || "Untitled").slice(0, 160)} | ${String(task.course || "General")} | due: ${String(task.due || "Not scheduled")} | status: ${task.done ? "completed" : "open"} | priority: ${String(task.priority || "Normal")}`
      ).join("\n")
    : "No task details provided.";

  const contents = safeMessages.map((item) => ({
    role: item.role === "assistant" ? "model" : "user",
    parts: [{ text: item.text.slice(0, 4000) }]
  }));

  try {
    const modelCandidates = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];
    let geminiResponse;
    let data;
    let selectedModel = modelCandidates[0];

    // Try the primary model, then a lighter supported model if Google is busy.
    for (let index = 0; index < modelCandidates.length; index += 1) {
      selectedModel = modelCandidates[index];
      geminiResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${selectedModel}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": apiKey
          },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{
                text: "You are LifeSync, a supportive study and life-planning assistant for an online student who also has family responsibilities. Use simple, kind, practical language. Help prioritize tasks, break assignments into small steps, and make realistic study plans. The current date is " + currentDate + " (YYYY-MM-DD). Deadline rules: compare explicit calendar dates with the current date; dates before today are OVERDUE, today is DUE TODAY, and later dates are UPCOMING. Never describe an overdue deadline as future work. If a task says Today or Tomorrow, preserve that relative label as supplied by the app; do not convert it into a calendar date unless the date is known. Prioritize overdue tasks thoughtfully, but explain that they are overdue and ask whether the deadline has been extended if that matters. Do not invent deadlines, assume completed tasks are open, or claim to have changed calendars, sent emails, or taken external actions. If information is missing or a date is ambiguous, say so. Keep answers concise and actionable.\\n\\nCurrent task list:\\n" + taskSummary
              }]
            },
            contents,
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 700
            }
          })
        }
      );

      data = await geminiResponse.json();
      if (geminiResponse.ok) break;

      const retryable = geminiResponse.status === 429 || geminiResponse.status === 503 || geminiResponse.status === 502;
      if (!retryable || index === modelCandidates.length - 1) {
        const message = data?.error?.message || "Gemini API request failed.";
        return res.status(geminiResponse.status >= 400 && geminiResponse.status < 600 ? geminiResponse.status : 502)
          .json({ error: message });
      }
    }
    const data = await geminiResponse.json();
    if (!geminiResponse.ok) {
      const message = data?.error?.message || "Gemini API request failed.";
      return res.status(geminiResponse.status >= 400 && geminiResponse.status < 600 ? geminiResponse.status : 502)
        .json({ error: message });
    }

    const reply = data?.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return res.status(502).json({ error: "Gemini did not return a text response. Please try again." });
    }

    return res.status(200).json({ reply, provider: "Gemini", model: selectedModel });
  } catch (error) {
    return res.status(502).json({ error: "Could not reach Gemini. Please try again in a moment." });
  }
}
