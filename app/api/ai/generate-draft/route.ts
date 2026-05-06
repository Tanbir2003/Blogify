import { generateText } from 'ai'
import { createGroq } from '@ai-sdk/groq'
import { NextRequest, NextResponse } from 'next/server'

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

// 🎯 Category-specific tone (more natural)
const CATEGORY_PROMPTS: Record<string, string> = {
  tech: 'Explain in a practical and relatable way with real-world relevance.',
  life: 'Write in a personal, reflective, and relatable tone.',
  travel: 'Make it vivid and experience-driven.',
  food: 'Make it sensory and engaging with useful tips.',
  health: 'Keep it simple, informative, and realistic.',
  business: 'Focus on practical insights and real-world value.',
  education: 'Make it clear, helpful, and student-friendly.',
  entertainment: 'Keep it fun, engaging, and opinionated.',
  sports: 'Add energy, insights, and analysis.',
  gaming: 'Make it exciting with tips and opinions.',
  arts: 'Keep it expressive and thoughtful.',
  science: 'Explain in a simple and interesting way.',
}

// ✅ Minimal cleaner (no heavy regex needed anymore)
function cleanContent(text: string): string {
  return text
    .replace(/\*\*/g, '') // just in case model adds bold
    .replace(/#+\s*/g, '') // remove accidental headings
    .trim()
}

export async function POST(request: NextRequest) {
  try {
    const { topic, category, includeImage } = await request.json()

    if (!topic || !category) {
      return NextResponse.json(
        { error: 'Missing required fields: topic and category' },
        { status: 400 }
      )
    }

    const isApiKeyMissing =
      !process.env.GROQ_API_KEY ||
      process.env.GROQ_API_KEY === 'your_groq_api_key_here'

    // ⚠️ Mock fallback
    if (isApiKeyMissing) {
      const title = `Demo Blog: ${topic}`

      return NextResponse.json({
        title,
        content: `INTRODUCTION:
This is a demo blog about ${topic}.

MAIN INSIGHTS:
This topic plays an important role in ${category} and affects everyday life in practical ways.

PRACTICAL TIPS:
- Keep learning and exploring
- Apply knowledge in real scenarios
- Stay consistent

CONCLUSION:
Add your GROQ API key to generate real human-like blogs.`,
        category,
        imageUrl: includeImage
          ? `/api/generate-image?topic=${encodeURIComponent(topic)}`
          : undefined,
      })
    }

    // 🧠 Generate Title
    const { text: rawTitle } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `Create a short, catchy, human-like blog title for: "${topic}". Return only plain text.`,
      maxTokens: 40,
    })

    // ✨ Generate Content (Humanized + Clean)
    const { text: rawContent } = await generateText({
      model: groq('llama-3.3-70b-versatile'),
      prompt: `
${CATEGORY_PROMPTS[category] || CATEGORY_PROMPTS.tech}

Topic: "${topic}"

Write a human-like blog post (~300 words).

Rules:
- Use a natural, conversational tone (avoid robotic AI style)
- Keep sentences simple and readable
- Avoid generic filler content
- Make it feel like a real person wrote it

Formatting:
- Do NOT use markdown (#, ##, *, **)
- Use plain text only
- Subheadings must be in ALL CAPS followed by a colon

Structure:
INTRODUCTION:
MAIN INSIGHTS:
PRACTICAL TIPS:
CONCLUSION:
`,
      maxTokens: 700,
    })

    return NextResponse.json({
      title: cleanContent(rawTitle),
      content: cleanContent(rawContent),
      category,
      imageUrl: includeImage
        ? `/api/generate-image?topic=${encodeURIComponent(topic)}`
        : undefined,
    })

  } catch (error) {
    console.error('❌ Blog generation error:', error)

    return NextResponse.json(
      { error: 'Failed to generate blog' },
      { status: 500 }
    )
  }
}