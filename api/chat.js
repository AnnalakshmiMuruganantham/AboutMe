import { answerWithGemini } from "./gemini.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const result = await answerWithGemini(req.body?.messages || []);
    return res.status(200).json(result);
  } catch {
    return res.status(502).json({ error: "The assistant is temporarily unavailable." });
  }
}