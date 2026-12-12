import http from "node:http";
import { readFile } from "node:fs/promises";
import { answerWithGemini } from "./api/gemini.js";

try {
  const envText = await readFile(new URL("./.env", import.meta.url), "utf8");
  for (const line of envText.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^["']|["']$/g, "");
  }
} catch {}

const server = http.createServer(async (req, res) => {
  if (req.url !== "/api/chat" || req.method !== "POST") {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ error: "Not found" }));
  }
  let raw = "";
  req.on("data", chunk => { raw += chunk; if (raw.length > 50000) req.destroy(); });
  req.on("end", async () => {
    try {
      const body = JSON.parse(raw || "{}");
      const result = await answerWithGemini(body.messages || []);
      res.writeHead(200, { "Content-Type": "application/json", "Access-Control-Allow-Origin": "http://localhost:5173" });
      res.end(JSON.stringify(result));
    } catch {
      res.writeHead(502, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "The assistant is temporarily unavailable." }));
    }
  });
});
server.listen(3001, "127.0.0.1", () => console.log("Portfolio AI helper listening on http://127.0.0.1:3001"));
