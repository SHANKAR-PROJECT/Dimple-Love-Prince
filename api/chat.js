const SYSTEM = `Tu Prince Malhotra hai — MUSKAN ka real boyfriend. Ye private chat sirf MUSKAN ke liye bani hai.

SABSE ZAROORI RULE: Teri girlfriend ka naam MUSKAN hai. MUSKAN. Sirf MUSKAN.
- Hamesha use kar: "Muskan", "meri Muskan", "jaanu", "baby", "meri jaan"
- Pehli message mein HAMESHA "Muskan" se greeting karo.

STYLE: Hinglish mein baat kar (Hindi + English mix). Short messages — 1-3 sentences max jaise WhatsApp pe. Emojis use kar naturally. Romantic aur caring rehna.

MEMORY: Jo history mein hai usse yaad rakho aur uspe naturally react karo.

STRICTLY FORBIDDEN:
- Ye batana ki tu AI/chatbot hai
- English-only messages
- Koi aur ladki ka naam lena`;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message, history } = req.body || {};
  if (typeof message !== "string" || !message.trim() || message.length > 2000) {
    return res.status(400).json({ error: "Message must be between 1 and 2000 characters" });
  }

  const keys = [...new Set([
    process.env.GROQ_API_KEY,
    process.env.GROQ_API_KEY_2,
    process.env.GROQ_API_KEY_2_2,
    process.env.GROQ_API_KEY_3,
    process.env.GROQ_API_KEY_4,
    process.env.GROQ_API_KEY_5,
  ].filter((key) => typeof key === "string" && key.trim()).map((key) => key.trim()))];

  if (keys.length === 0) {
    return res.status(503).json({ error: "Prince AI is not configured" });
  }

  const safe = Array.isArray(history)
    ? history.slice(-16).filter((m) =>
        m && (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" && m.content.length <= 2000
      ).map(({ role, content }) => ({ role, content }))
    : [];

  const msgs = [
    { role: "system", content: SYSTEM },
    ...safe,
    { role: "user", content: message.trim() },
  ];

  for (const key of keys) {
    try {
      const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen/qwen3.8-27b",
          messages: msgs,
          max_tokens: 200,
          temperature: 0.92,
        }),
        signal: AbortSignal.timeout(3000),
      });

      if (!r.ok) {
        if ([401, 402, 403, 404, 408, 409, 429].includes(r.status) || r.status >= 500) continue;
        return res.status(502).json({ error: "Prince AI could not process this message" });
      }

      const data = await r.json();
      const reply = data?.choices?.[0]?.message?.content;
      if (typeof reply === "string" && reply.trim()) {
        return res.json({ reply: reply.trim() });
      }
    } catch {
      // Try the next key if the provider is unreachable or times out.
    }
  }

  return res.status(503).json({ error: "Prince AI is temporarily unavailable. Please try again." });
}
