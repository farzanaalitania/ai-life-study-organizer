const FEEDS = {
  Ayesha: [
    { name: "IEEE Spectrum", url: "https://spectrum.ieee.org/feeds/feed.rss", terms: ["computer", "software", "artificial intelligence", "AI", "data", "cyber", "technology", "robot"] },
    { name: "CISA Cybersecurity Advisories", url: "https://www.cisa.gov/cybersecurity-advisories/all.xml", terms: ["cyber", "security", "software", "technology", "vulnerability"] },
    { name: "IBM Think", url: "https://www.ibm.com/blogs/think/feed/", terms: ["AI", "artificial intelligence", "data", "technology", "software", "cloud"] }
  ],
  Nadia: [
    { name: "World Health Organization", url: "https://www.who.int/rss-feeds/news-english.xml", terms: ["health", "public health", "disease", "research", "healthcare", "global"] },
    { name: "National Institutes of Health", url: "https://www.nih.gov/news-events/news-releases/rss.xml", terms: ["health", "medical", "research", "public health", "clinical"] },
    { name: "Wellcome", url: "https://wellcome.org/news", terms: ["health", "research", "global health", "science"] }
  ],
  Rafi: [
    { name: "Bank for International Settlements", url: "https://www.bis.org/doclist/all_pressrels.rss", terms: ["fintech", "financial", "bank", "digital", "payment", "finance", "technology"] },
    { name: "European Central Bank", url: "https://www.ecb.europa.eu/rss/press.html", terms: ["finance", "bank", "digital", "payment", "financial", "economy"] },
    { name: "Federal Reserve", url: "https://www.federalreserve.gov/feeds/press_all.xml", terms: ["bank", "finance", "financial", "payment", "digital", "economy"] }
  ]
};

function decodeXml(value = "") {
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function tag(block, names) {
  for (const name of names) {
    const match = block.match(new RegExp("<(?:[\\w.-]+:)?" + name + "(?:\\s[^>]*)?>([\\s\\S]*?)<\\/(?:[\\w.-]+:)?" + name + "\\s*>", "i"));
    if (match) return decodeXml(match[1]);
  }
  return "";
}
function parseFeed(xml, source) {
  const blocks = xml.match(/<(item|entry)(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi) || [];
  return blocks.map((block, index) => {
    const linkTag = block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?\s*>/i);
    const link = tag(block, ["link"]) || linkTag?.[1] || "";
    return {
      id: source.name + "-" + index,
      subject: tag(block, ["title"]) || "Untitled update",
      sender: source.name,
      date: tag(block, ["pubDate", "published", "updated", "date"]) || "Date not provided",
      link: link.trim(),
      snippet: tag(block, ["description", "summary", "content", "encoded"]).slice(0, 1800)
    };
  }).filter(item => item.link && /^https?:\/\//i.test(item.link));
}
function basicSummaries(items) {
  return items.map(item => {
    const description = (item.snippet || "").trim();
    const sentences = description.split(/(?<=[.!?])\\s+/).filter(Boolean).slice(0, 2);
    return {
      ...item,
      summary: {
        summary: sentences.join(" ") || "The publisher feed provides this headline but no readable summary. Open the original source for details.",
        opportunities: ["No specific job, internship, or scholarship was verified in this feed description."],
        deadlines: ["No deadline stated in the available feed description."],
        reason: "Matched the selected profile's public career and industry topics."
      }
    };
  });
}

async function summarize(items, profile) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return { items: basicSummaries(items), usedAI: false };

  try {
    const prompt = "Summarize these publicly available publisher updates for " + profile + ". Use only the supplied text. Do not invent jobs, internships, scholarships, deadlines, or facts. If no opportunity or deadline is stated, say so. Return JSON array with objects containing id, summary (2 simple sentences), opportunities (array), deadlines (array), reason. Items: " + JSON.stringify(items.map(({id,subject,sender,date,snippet}) => ({id,subject,sender,date,snippet})));
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }], generationConfig: { temperature: 0.2, maxOutputTokens: 2600, responseMimeType: "application/json" } }),
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) return { items: basicSummaries(items), usedAI: false };
    const data = await response.json();
    const raw = data?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    if (!raw) return { items: basicSummaries(items), usedAI: false };
    const summaries = JSON.parse(raw);
    if (!Array.isArray(summaries)) return { items: basicSummaries(items), usedAI: false };
    const byId = new Map(summaries.map(item => [item.id, item]));
    const result = items.map(item => {
      const summary = byId.get(item.id);
      return {
        ...item,
        summary: summary && typeof summary.summary === "string" ? {
          summary: summary.summary,
          opportunities: Array.isArray(summary.opportunities) ? summary.opportunities : ["No specific opportunity stated."],
          deadlines: Array.isArray(summary.deadlines) ? summary.deadlines : ["No deadline stated."],
          reason: summary.reason || "Relevant to the selected profile."
        } : basicSummaries([item])[0].summary
      };
    });
    return { items: result, usedAI: true };
  } catch {
    return { items: basicSummaries(items), usedAI: false };
  }
}
export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed." });
  const profile = String(req.query.profile || "Ayesha");
  if (!Object.prototype.hasOwnProperty.call(FEEDS, profile)) return res.status(400).json({ error: "Unknown student profile." });
  try {
    const feedResults = await Promise.all(FEEDS[profile].map(async source => {
      try {
        const response = await fetch(source.url, { headers: { "User-Agent": "LifeSyncPublicCareerUpdates/1.0" }, signal: AbortSignal.timeout(8000) });
        if (!response.ok) return [];
        const xml = await response.text();
        return parseFeed(xml, source).map(item => ({ ...item, _terms: source.terms }));
      } catch { return []; }
    }));
    const terms = FEEDS[profile].flatMap(source => source.terms).map(term => term.toLowerCase());
    const all = feedResults.flat().filter(item => {
      const text = (item.subject + " " + item.snippet).toLowerCase();
      return terms.some(term => text.includes(term));
    });
    const unique = Array.from(new Map(all.map(item => [item.link, item])).values())
      .sort((a,b) => Date.parse(b.date) - Date.parse(a.date)).slice(0, 12)
      .map(({_terms, ...item}) => item);
    if (!unique.length) return res.status(200).json({ newsletters: [], message: "No public feed items were available right now. Try again later or open the official publisher links above." });
    const result = await summarize(unique, profile);
    const message = result.usedAI
      ? "Retrieved and summarized from public publisher feeds. No Gmail or private account was accessed."
      : "Public updates were retrieved. AI summarization was unavailable, so these cards show short descriptions from the publisher feeds. No Gmail or private account was accessed.";
    // Only expose fields required by the public newsletter cards.
    // Publisher sender, raw snippet, and subject are used server-side for filtering
    // and summarization, but are not returned to unauthenticated visitors.
    const publicNewsletters = result.items.map(({ id, date, link, summary }) => ({
      id, date, link, summary
    }));
    return res.status(200).json({ profile, newsletters: publicNewsletters, message });
  } catch (error) {
    return res.status(502).json({ error: error.message || "Could not retrieve public updates." });
  }
}
