# explainer

The chat bubble that appears on every page of this site. Plain JavaScript, no build step, just like the labs.

## Files

| File | What it is |
|---|---|
| `explainer.js` | The whole assistant: reads the page, draws the chat, asks the AI, highlights answers |
| `explainer.css` | How the bubble and chat panel look |
| `config.js` | This site's settings: what the assistant knows about the site, where the bubble sits |
| `dev-key.example.js` | Template for a private key used only on localhost |
| `dev-key.local.js` | Your private key (you create it; git ignores it) |

`header.js` (one folder up) loads `explainer.js`, then `config.js`, on every page.

## How `explainer.js` works

1. **`readPage()`** reads the page's text (headings, paragraphs, lists, tables, image descriptions) into small numbered blocks: `b0`, `b1`, … It skips menus, footers, forms and anything marked `data-explainer-ignore`.
2. **`buildWidget()`** draws the round bubble and the chat panel.
3. **`ask()`** sends the site info, the page blocks and the question to a free AI model on OpenRouter, using the visitor's own key.
4. **`parseReply()`** checks the reply: highlights must point at real blocks, links must be pages listed in `config.js`.
5. **`render()`** shows the chat, and **`highlight()`** outlines the blocks the answer mentions.

The chat is saved for the browser tab, so it follows you from page to page.

**Sage:** flip the switch and the AI only answers with a cryptic omen plus highlights, never a plain answer.

## Trying it on your computer

1. Copy `dev-key.example.js` to `dev-key.local.js` and paste your OpenRouter key into it. (Or skip this and add a key with ⚙ in the chat.)
2. Serve the site from its root folder, e.g. VS Code **Live Server**, or `npx serve .`
3. Open the `localhost` address. The bubble is in the bottom-right corner.

## On the live site

Visitors click ⚙ (or "Add API key") and paste their own free key from https://openrouter.ai/keys. It stays in their browser and is only sent to OpenRouter, so the site needs no server.

> Free OpenRouter models allow 50 requests a day per account, or 1,000 a day once the account has bought $10 of credits.

## Using it on another site

Copy `explainer.js` and `explainer.css` into the same folder, then on every page:

```html
<script src="explainer.js"></script>
<script>
  Explainer.init({
    position: "bottom-right", // or bottom-left, top-right, top-left
    site: {
      name: "My Site",
      description: "What this site is for.",
      pages: { "/about.html": "About the project" },
    },
  });
</script>
```

Hints for the assistant, in any page's HTML:

```html
<main data-explainer-context="This page shows my final project demo.">
<section data-explainer-ignore>Never sent to the AI</section>
```

## The packaged version

A TypeScript version built for publishing to npm (with a build, tests and an optional key-hiding proxy) is kept in `projects/iat-806/project/explainer/`. The site doesn't use it; it's there for publishing later.
