# Annalakshmi N M — Portfolio V3

A local-first React portfolio with an editorial / immersive visual direction, using Annalakshmi's supplied portrait as the hero image.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open the local Vite URL printed in the terminal (usually http://localhost:5173).

## What's new in V3

- Uses the newly supplied `public/annalakshmi-portrait.webp` image in the hero.
- Reworked visual identity: ink-dark canvas, acid-lime accents, coral/lavender lighting, oversized typography and editorial layouts.
- Scroll progress bar, section-aware navigation, animated ticker, ambient pointer lighting and scroll-triggered reveal choreography.
- Staggered skill, experience, project and contact reveals; dimensional card transitions and animated orbital portrait elements.
- Respects `prefers-reduced-motion` and uses a simpler mobile layout.
- Keeps portfolio search, WhatsApp contact, Web3Forms contact form and AI assistant fallback.
- MyITCareer remains as a past-work entry but has no external website link.
- Adds `public/resume.pdf` for the resume download button.

## Free integrations

### Contact form
The project retains the Web3Forms access key already configured in the earlier portfolio source. If it has been disabled, create a replacement at https://web3forms.com/ and update `web3FormsAccessKey` in `src/content.js`.

### AI assistant
Without a Gemini key, the chatbot answers from the local portfolio knowledge base. To enable dynamic answers, create a key in Google AI Studio, add it to `.env` as `GEMINI_API_KEY=...`, and restart the dev server. Never commit `.env`.

## Content
Update `src/content.js` to edit the profile, skills, experience, projects, education and certifications.

## Build and preview

```bash
npm run build
npm run preview
```

The current environment timed out while installing npm dependencies, so run the commands above locally to install and verify the production build before deployment.
