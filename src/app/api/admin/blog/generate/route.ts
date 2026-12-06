import Anthropic from '@anthropic-ai/sdk'

export const maxDuration = 120

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

export async function POST(request: Request) {
  const { title, rawContent, keywords } = await request.json()

  if (!title?.trim() || !rawContent?.trim()) {
    return Response.json({ error: 'Title and raw content are required.' }, { status: 400 })
  }

  const systemPrompt = `You are a professional content writer for Seagull Inflatables, a marine safety specialists company based in Falmouth, Antigua, operating since 1987. The company provides life raft servicing, fire extinguisher inspection, inflatable repair, outboard engine sales and service, GMDSS certification, fabric covers, and ANSUL fire suppression systems.

Write authoritative, engaging blog posts that demonstrate deep marine safety expertise. Tone: professional but accessible — suitable for boat owners, yacht captains, charter operators, and marine enthusiasts in the Caribbean.`

  const userPrompt = `Write a complete blog post for Seagull Inflatables based on the following:

TITLE: ${title}

RAW CONTENT / NOTES:
${rawContent}

${keywords ? `TARGET KEYWORDS: ${keywords}` : ''}

Your response must be a valid JSON object with exactly these fields:
{
  "content": "full blog post in markdown format — use ## for section headings, include an introduction, 3-5 body sections, and a conclusion. Aim for 600-900 words.",
  "excerpt": "2-3 sentence engaging summary of the post (under 200 characters)",
  "slug": "url-friendly-slug-based-on-the-title",
  "meta_title": "SEO page title under 60 characters",
  "meta_description": "SEO meta description under 160 characters",
  "tags": ["Tag1", "Tag2", "Tag3"]
}

Respond ONLY with the JSON object. No preamble, no markdown code fences.`

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 4000,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    })

    const responseText = message.content[0].type === 'text' ? message.content[0].text : ''

    // Strip any markdown code fences if Claude adds them
    const clean = responseText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim()
    const jsonMatch = clean.match(/\{[\s\S]*\}/)
    if (!jsonMatch) {
      return Response.json({ error: 'Failed to parse generated content. Please try again.' }, { status: 500 })
    }

    const generated = JSON.parse(jsonMatch[0])
    return Response.json(generated)
  } catch (err: any) {
    console.error('Blog generation error:', err)
    return Response.json({ error: err.message ?? 'Generation failed. Please try again.' }, { status: 500 })
  }
}
