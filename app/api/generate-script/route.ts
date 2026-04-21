import Anthropic from '@anthropic-ai/sdk'

export const runtime = 'nodejs'

const client = new Anthropic()

export async function POST(req: Request) {
  try {
    const { trackTitle, category, frequencyBand, benefits, durationMinutes } = await req.json()

    const prompt = `You are a mindfulness and meditation guide writing a guided session script.

Create a ${durationMinutes}-minute guided ${category} meditation script tailored for the "${trackTitle}" binaural beats session.

Context:
- Frequency band: ${frequencyBand}
- Benefits targeted: ${benefits.join(', ')}
- Setting: Professional context (corporate wellness)
- Audience: Busy professionals using this during a work break, before a meeting, or for focused recovery

Requirements:
- Begin with a brief 2-3 sentence orientation (settle in, close eyes, take three breaths)
- Use calming, direct language — no spiritual jargon
- Include breath cues and body-scan moments appropriate for the frequency band
- End with a gentle 30-second return to awareness
- Total length should match ~${durationMinutes} minutes when read aloud at a slow, deliberate pace
- Write the script in full, with natural paragraph breaks — no scene labels or brackets

Begin the script now:`

    const stream = await client.messages.stream({
      model: 'claude-sonnet-4-6',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    })

    const encoder = new TextEncoder()

    const readable = new ReadableStream({
      async start(controller) {
        for await (const event of stream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            const data = JSON.stringify({ delta: event.delta.text })
            controller.enqueue(encoder.encode(`data: ${data}\n\n`))
          }
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'))
        controller.close()
      },
    })

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    })
  } catch (err) {
    console.error('Script generation error:', err)
    return new Response(JSON.stringify({ error: 'Failed to generate script' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
}
