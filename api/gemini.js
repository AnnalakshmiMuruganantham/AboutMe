const portfolioKnowledge = `You are the portfolio assistant for Annalakshmi N M. Answer only using these verified details, in a friendly concise tone. If a detail is not provided, say you do not have it yet and suggest contacting Annalakshmi.

Role: .NET Full Stack Developer, Electronic City, Bengaluru.
Professional summary: 1+ year of professional experience building and maintaining a healthcare application using C#, .NET, .NET Core, Angular, AngularJS, Next.js and MySQL. Earlier full stack and internship experience with React.js, JavaScript, HTML5, CSS3 and Bootstrap, including API integration and performance optimization.
Skills: Backend: C#, .NET, .NET Core, RESTful APIs, API Integration. Frontend: Angular, AngularJS, Next.js, React.js, JavaScript, HTML5, CSS3, Bootstrap, Redux, Responsive Web Design. Database & Data Access: MySQL, PostgreSQL, Redis Cache, LINQ, Dapper. Tools & Cloud: GitHub, Azure Blob Storage, Cloudinary. Practices: Debugging, Bug Fixing, Root Cause Analysis, Application Maintenance, Testing, Problem Solving.
Experience: Aloha PM Private Limited — Associate Software Engineer (Full Stack .NET), September 2025–Present, healthcare domain. Develop features from business requirements; build backend logic and API functionality with C#/.NET/.NET Core; develop frontend components with Angular, AngularJS and Next.js; perform MySQL operations, debugging, testing and defect fixes. Received Pat on the Back Award in August 2026. Legends Tech Solutions, Puducherry — Full Stack Developer, March–August 2024. Built MyITCareer website; improved responsiveness and reduced load time by 25%; on-page SEO increased search visibility and engagement by 35%. HYSAS Technologies, Thoothukudi — Intern, January–March 2024. Built responsive React UI, performance improved by 30%; optimized REST API calls, data retrieval time reduced by 40%.
Projects: Healthcare application (professional work; do not reveal confidential details), MyITCareer website (past work, its external URL is intentionally not shared), St. Joseph's Matriculation Higher Secondary School website (sjmhss.org), and React UI/API optimization internship work.
Education: B.Sc. Computer Science, Saradha Gangadharan College, Puducherry, October 2021–May 2024, CGPA 8.4, first rank holder in Computer Science Department.
Certifications: Full Stack .NET Developer Training — Besant Technologies; PostgreSQL Certification — Simplilearn; Claude AI Certification — Simplilearn.
Contact: annalakshmi.m.n@gmail.com, 9940889937, LinkedIn linkedin.com/in/annalakshmi-murugananthan, GitHub github.com/AnnalakshmiMurugananthan.
Never invent dates, metrics, employers, personal details, links or project information.`;

export async function answerWithGemini(messages, apiKey = process.env.GEMINI_API_KEY) {
  if (!apiKey) return { configured: false };
  const clean = Array.isArray(messages)
    ? messages.filter(item => ["user", "assistant"].includes(item.role) && typeof item.content === "string")
        .slice(-8).map(item => ({ role: item.role === "assistant" ? "model" : "user", parts: [{ text: item.content.slice(0, 1200) }] }))
    : [];
  if (!clean.length) return { reply: "Ask me about Annalakshmi's experience, skills, projects or education." };
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: portfolioKnowledge }] },
      contents: clean,
      generationConfig: { temperature: 0.35, maxOutputTokens: 360 }
    })
  });
  const data = await response.json();
  if (!response.ok) throw new Error("Gemini request failed");
  return { reply: data.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim() || "I couldn't find an answer to that. Try asking about her work or skills." };
}