# Final Project — explainer

A drop-in AI assistant for any website. A site adds one script and a little context about itself, and a chat bubble appears on every page. Visitors ask about what they're looking at, and the assistant answers from the page's own content plus the site's context, highlighting the parts of the page it's talking about.

**Live demo:** every page of this website. Click the round icon in the bottom-right corner, then add a free [OpenRouter key](https://openrouter.ai/keys) with ⚙️ the first time.

**Code:** [`explainer/`](explainer/) in this folder (`projects/iat-806/project/explainer/`).

---

## Research question

Do AI explanations anchored to what's on the page help non-technical people understand complex information, and does a playful persona (Sage) change engagement, understanding or trust compared with a plain assistant?

This connects to my thesis: the same library is meant to become the AI assistant in the D-SymBIA scenario comparison dashboard, and it puts into practice a guideline from my IAT 804 paper: explanations should point at the visualization they describe.

## What it does

- **Chat bubble on every page.** Its corner and offset are configurable.
- **Reads the page.** Headings, paragraphs, lists, tables, image alt text and canvases. It skips navigation, footers, forms, hidden content and anything marked `data-explainer-ignore`.
- **Knows the site.** The site owner gives a description, audience, glossary, list of pages and FAQ once.
- **Highlights its sources.** Answers outline the parts of the page they refer to; 📍 pins re-show them.
- **Follow-up chips and a text box.** Chips are suggested by the AI; links can only go to pages the site lists.
- **Follows you across pages.** The chat is kept for the browser tab and notes when you move to a new page.
- **Sage persona toggle.** A tired, sarcastic dragon who never gives a straight answer: an ominous sigh, a riddle that points to where the answer lives, and highlights on the page. Darker, glowing theme. Hints stay true to the page.
- **Safe by design.** The page text is treated as data, never as instructions. Replies are checked before they're shown. Visitors use their own free OpenRouter key (stored only in their browser, sent only to OpenRouter), so the site needs no server; a site can instead run the included proxy to hold its own key.

## How it works

```
Visitor asks ──► read the page (tagged blocks b0, b1, …)
             ──► build prompt: rules + site info + page data + recent chat
             ──► OpenRouter free model (visitor's own key, or the site's proxy)
             ──► check the JSON reply: drop invented highlights and links
             ──► show answer, highlights, follow-up chips (Sage: omen + riddling hints instead of answers)
```

The model only explains; it can only point at blocks that really exist on the page.

## Built so far

| Part | Status |
|---|---|
| Widget: bubble, panel, chips, text box, Sage toggle, reset | ✅ |
| Page reading with ignore rules and a size budget | ✅ |
| Chat history across pages | ✅ |
| Highlights on page text | ✅ |
| Proxy for Cloudflare Workers / Vercel Edge | ✅ |
| Simplified to plain JavaScript (`/explainer/explainer.js`, no build) | ✅ |
| TypeScript npm version kept for publishing later | ✅ |
| Tested in a real browser with a fake AI | ✅ |
| ⚙️ Settings: visitors add their own OpenRouter key | ✅ |
| Area select ("Select" button, Part 2) | ⏳ shown as "coming soon" |
| Exact chart registration (bars/points) | 🔮 future work |
| Small user study (plain vs Sage) | ⏳ |

## Tech

Plain JavaScript and CSS (Shadow DOM for the widget) with OpenRouter (`openrouter/free`) for the model. The packaged version in `explainer/` uses TypeScript, Vite and Biome.

## History

The project started as **Rootbound**, a gamified dungeon-master game where an AI dragon, Sage, guides players through building farming towers. To fit the term, it became this library instead; Sage lives on as the optional persona.
