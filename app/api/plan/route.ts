import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.OPENAI_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { duration, focus, experience, style, intention } = await req.json();

    if (!duration) {
      return NextResponse.json({ error: "Please select a session duration." }, { status: 400 });
    }

    const prompt = `You are an experienced mindfulness meditation teacher and scriptwriter. Create a personalized, immersive meditation script.

**Session Duration:** ${duration} minutes
**Primary Focus:** ${focus || "Stress reduction and relaxation"}
**Experience Level:** ${experience || "Beginner"}
**Style Preference:** ${style || "Guided visualization with gentle breath awareness"}
**Personal Intention:** ${intention || "General wellness and mental clarity"}

Create a complete meditation script in this format:

## 🧘 Guided Meditation Script

### Opening / Groundin
[2-3 sentences to help them settle in]

### Breath Awareness
[A 2-3 minute breath-focused section with specific instructions]

### Body Scan
[A gentle body scan section — progressive relaxation from toes to crown]

### Visualization / Core Theme
[The main visualization or theme — detailed, sensory-rich, 3-5 minutes of content]

### Positive Affirmations / Intention Setting
[3-5 affirmations or a short intention-setting exercise]

### Closing & Return
[Gentle cues to return to the room, wiggle fingers/toes, take a deep breath]

### 💡 Post-Session Tips
2-3 gentle tips to carry the benefits into daily life.

Write in second person ("you"). Be warm, calm, and specific. Include suggested timing cues in brackets like [pause 10 seconds].`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 1400,
      temperature: 0.7,
    });

    const plan = completion.choices[0]?.message?.content;
    if (!plan) {
      return NextResponse.json({ error: "Failed to generate meditation script." }, { status: 500 });
    }

    return NextResponse.json({ plan });
  } catch (error: unknown) {
    console.error("Meditation script error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
