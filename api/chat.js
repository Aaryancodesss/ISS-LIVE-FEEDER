const fallbackResponse = (question, context) => {
  const lowered = question.toLowerCase();

  if (lowered.includes("where") && lowered.includes("iss")) {
    return `ISS telemetry shows the station over ${context.iss.region} at latitude ${context.iss.latitude} and longitude ${context.iss.longitude}.`;
  }

  if (lowered.includes("fast") || lowered.includes("speed")) {
    return `The dashboard currently estimates ISS speed at ${context.iss.speedKmh} km/h with orbital velocity shown as ${context.iss.orbitalVelocity} km/h.`;
  }

  if (lowered.includes("news") || lowered.includes("summarize")) {
    const top = context.news.slice(0, 3).map((item) => item.title).join(" | ");
    return top
      ? `Top current dashboard headlines: ${top}.`
      : "No cached news headlines are available in the dashboard state yet.";
  }

  if (lowered.includes("how many") && lowered.includes("space")) {
    return `The dashboard currently tracks ${context.people.count} people in space.`;
  }

  return "Orbital AI can answer only from the current dashboard state: ISS telemetry, astronaut roster, news cache, and section analytics.";
};

export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ message: "Method not allowed" });
  }

  const apiKey = process.env.VITE_AI_TOKEN;
  const { question, context } = request.body || {};

  if (!question || !context) {
    return response.status(400).json({ message: "Missing question or dashboard context." });
  }

  const fallback = fallbackResponse(question, context);
  if (!apiKey) {
    return response.status(200).json({ answer: fallback, source: "fallback" });
  }

  try {
    const aiResponse = await fetch("https://router.huggingface.co/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "mistralai/Mistral-7B-Instruct-v0.2",
        temperature: 0.2,
        max_tokens: 220,
        messages: [
          {
            role: "system",
            content:
              "You are Orbital AI, a concise mission-control assistant. Answer only from the provided dashboard JSON. If information is unavailable in the JSON, say that it is unavailable in the current dashboard state. Do not use external knowledge.",
          },
          {
            role: "user",
            content: `Dashboard state:\n${JSON.stringify(context, null, 2)}\n\nQuestion: ${question}`,
          },
        ],
      }),
    });

    if (!aiResponse.ok) {
      throw new Error(`AI request failed: ${aiResponse.status}`);
    }

    const data = await aiResponse.json();
    const answer = data.choices?.[0]?.message?.content?.trim() || fallback;
    return response.status(200).json({ answer, source: "hf" });
  } catch {
    return response.status(200).json({ answer: fallback, source: "fallback" });
  }
}
