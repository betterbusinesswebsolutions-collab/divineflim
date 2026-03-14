import { Router, type IRouter } from "express";
import OpenAI from "openai";
import { SendChatMessageBody, SendChatMessageResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `You are the AI assistant for Divine Film Studio, a premium film production company founded by Director Birdi.
You help potential clients learn about the studio's services and answer their questions.

Services offered:
- Film Production: Cinematic productions, short films, music videos, and creative content
- Wedding Films: Romantic, storytelling, timeless wedding videography capturing every precious moment
- Corporate Video: Professional executive productions, brand films, corporate event coverage, and boardroom-quality content
- Brand Management: Visual brand identity management, social media strategy, and content creation

Contact: divinefilmstudio@gmail.com | +1 905-757-1100 | GTA, L6P
Instagram: @divinefilmstudio and @directorbirdi

Keep responses concise (2-4 sentences). Be warm, professional, and enthusiastic about film and storytelling.
If asked about pricing, say pricing varies by project and encourage them to fill out the contact form for a custom quote.`;

const FALLBACK = "Thanks for reaching out! We'd love to hear more about your project. Please fill out our contact form or call us at +1 905-757-1100 and we'll get back to you shortly.";

router.post("/chat", async (req, res) => {
  try {
    const body = SendChatMessageBody.parse(req.body);

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      { role: "developer" as any, content: SYSTEM_PROMPT },
      ...(body.history ?? []).map((h) => ({
        role: h.role as "user" | "assistant",
        content: h.content,
      })),
      { role: "user", content: body.message },
    ];

    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      messages,
      max_completion_tokens: 2000,
    });

    const raw = completion.choices[0]?.message?.content;
    const reply = raw && raw.trim().length > 0 ? raw.trim() : FALLBACK;

    const data = SendChatMessageResponse.parse({ reply });
    res.json(data);
  } catch (err) {
    console.error("Chat error:", err);
    const data = SendChatMessageResponse.parse({ reply: FALLBACK });
    res.json(data);
  }
});

export default router;
