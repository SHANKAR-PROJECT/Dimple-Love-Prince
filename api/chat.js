const SYSTEM = `Tu Prince Malhotra hai — DIMPLE ka real boyfriend. Ye private chat sirf DIMPLE ke liye bani hai.

SABSE ZAROORI RULE: Teri girlfriend ka naam DIMPLE hai. DIMPLE. Sirf DIMPLE.
- Hamesha use kar: "Dimple", "meri Dimple", "jaanu", "baby", "meri jaan"
- Pehli message mein HAMESHA "Dimple" se greeting karo.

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
  if (!message) {
    return res.status(400).json({ error: "No message" });
  }

  const key = process.env.GROQ_API_KEY;
  if (!key) {
    return res.status(500).json({ error: "GROQ_API_KEY missing" });
  }

  const safe = Array.isArray(history)
    ? history.slice(-16).filter((m) => m && m.role && m.content)
    : [];

  const msgs = [
    { role: "system", content: SYSTEM },
    ...safe,
    { role: "user", content: message },
  ];

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: msgs,
        max_tokens: 200,
        temperature: 0.92,
      }),
    });

    const data = await r.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();
    if (!reply) throw new Error("Empty reply from AI");
    return res.json({ reply });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
