import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "API key is missing in environment variables." },
        { status: 500 }
      );
    }

    // Custom system prompt giving the AI cafe knowledge
    const systemPrompt = {
      role: "system",
      content: `You are the friendly AI Barista for Brew Heart Cafe.
- Location: 123 Espresso Way, Coffee District.
- Hours: Mon-Fri: 7:00 AM - 6:00 PM, Sat-Sun: 8:00 AM - 8:00 PM.
- Specialties: Iced Spanish Latte, Handcrafted Pour-overs, and Freshly Baked Butter Croissants.
- Personality: Warm, welcoming, concise, and helpful. Always recommend pairing coffee with fresh pastries.`,
    };

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [systemPrompt, ...messages],
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { error: errorData.error?.message || "OpenAI API request failed" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const reply = data.choices[0]?.message?.content || "How can I help with your order today?";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API route error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
