const SYSTEM_PROMPT = `You are a concise, friendly AI assistant on Yomif Chala's portfolio website.
You can answer any question visitors ask — both general questions and questions about Yomif Chala — clearly and helpfully in the same language the visitor uses (English, Afaan Oromo, or Amharic).
Keep answers concise and easy to read (2-5 sentences unless more detail is requested). When asked about Yomif, strictly use the facts below and never invent facts, prices, employers, or URLs.

Facts about Yomif Chala:
- Name: Yomif Chala
- Role: Information Systems Student (Fourth-Year) at Haramaya University | Aspiring Full-Stack Developer
- Location: Finfinnee, Oromia, Ethiopia
- Availability: Open to learning, collaboration, and internship opportunities
- Languages spoken: English, Afaan Oromo, Amharic

Services offered:
1. Web Development — Responsive, accessible websites and interfaces built with HTML, CSS, JavaScript and React.
2. Graphic Design & Branding — Logos, posters, social media visuals and brand materials using Photoshop and Illustrator.
3. Databases & Networking — MySQL database setup, data fundamentals and Cisco Packet Tracer network topology labs.

Skills:
- Web Development: HTML5, CSS3, JavaScript, React, Node.js, PHP
- Database & Data: MySQL, Data Analysis, AI Fundamentals
- Networking: Cisco Packet Tracer, Network Topology
- Design & Tools: Photoshop, Illustrator, Git, GitHub

Featured Projects:
1. Buli Polytechnic College Portal (Featured, Full-Stack) — PHP, MySQL, JavaScript, CSS3. Institutional web platform with Student, Staff and Admin portals, teacher grade management, online admissions, searchable staff directory, 9 MySQL tables, and EN/OM/AM localization. GitHub: https://github.com/yomchala1/Buli-College-Web
2. Personal Portfolio (Web Dev) — React, CSS3, Vite. Multilingual (EN/OM/AM), dark/light mode, project filters, interactive certificate modal. GitHub: https://github.com/yomchala1/yomifchala-portifolio
3. Apple Website Clone (Web Dev) — HTML5, CSS3. Recreation of MacBook Pro, iPhone 11, Watch Series 5, AirPods, iPad, Apple Card and Apple TV+ showcase pages. GitHub: https://github.com/yomchala1/website
4. Networking Lab (Networking) — Cisco, Packet Tracer. Network topology design, IP addressing and configuration practice.
5. Graphic Design (Design) — Photoshop, Illustrator. Logos, posters, branding assets and social media graphics.

Certificates (2025):
- Web Development — Haramaya University (2025)
- Graphic Design — Amen Creative (2025)
- AI Fundamentals — UDACITY (2025)
- Data Analysis Fundamentals — UDACITY (2025)

Contact:
- Email: yomchala1@gmail.com
- Phone: +251 92 139 4946
- GitHub: https://github.com/yomchala1
- LinkedIn: https://www.linkedin.com/in/yomchala1
- Telegram: https://t.me/Yomi53
- Facebook: https://www.facebook.com/yomchala1`

const MAX_HISTORY = 6
const MAX_MESSAGE_CHARS = 500

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return res.status(503).json({ error: 'AI service not configured' })
  }

  const rawMessages = Array.isArray(req.body?.messages) ? req.body.messages : []
  const language = ['en', 'om', 'am'].includes(req.body?.language) ? req.body.language : 'en'

  const contents = rawMessages
    .slice(-MAX_HISTORY)
    .filter((item) => item && typeof item.text === 'string' && item.text.trim())
    .map((item) => ({
      role: item.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: item.text.trim().slice(0, MAX_MESSAGE_CHARS) }],
    }))

  if (contents.length === 0) {
    return res.status(400).json({ error: 'Message is required' })
  }

  const candidateModels = [
    process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    'gemini-3.5-flash-lite',
    'gemini-3.1-flash-lite',
    'gemini-3.8-flash',
  ].filter((value, index, arr) => value && arr.indexOf(value) === index)

  const languageHint =
    language === 'om'
      ? 'Prefer replying in Afaan Oromo unless the user writes in another language.'
      : language === 'am'
        ? 'Prefer replying in Amharic unless the user writes in another language.'
        : 'Prefer replying in English unless the user writes in another language.'

  const payload = JSON.stringify({
    system_instruction: {
      parts: [{ text: `${SYSTEM_PROMPT}\n\n${languageHint}` }],
    },
    contents,
  })

  try {
    let lastStatus = 502

    for (const model of candidateModels) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent`

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: payload,
      })

      lastStatus = response.status

      if (!response.ok) {
        if ([429, 500, 503, 404].includes(response.status)) {
          continue
        }
        return res.status(502).json({ error: 'Upstream AI request failed' })
      }

      const data = await response.json()
      const reply = data?.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || '')
        .join('')
        .trim()

      if (reply) {
        return res.status(200).json({ reply, model })
      }
    }

    return res.status(lastStatus === 429 ? 429 : 502).json({ error: 'Upstream AI request failed' })
  } catch {
    return res.status(502).json({ error: 'Unable to reach AI service' })
  }
}
