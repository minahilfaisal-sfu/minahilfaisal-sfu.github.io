// ===========================================================
// <site-header> — the header shared by every page.
//
// Use it on a page with two lines:
//   in <head>:  <script src="header.js"></script>   (with ../ per folder level)
//   in <body>:  <site-header></site-header>
//
// To add a page to the navigation, add it to NAV_LINKS below —
// every page picks it up. Links are worked out relative to where
// this file lives, so they work from any folder, both on the live
// site and when previewing locally.
// ===========================================================

const NAV_LINKS = [
  { label: "Home", path: "index.html" },
  { label: "Portfolio", path: "portfolio/index.html" },
  { label: "Projects", path: "projects/index.html" },
  { label: "Blog", path: "blog/index.html" },
];

// The site's root folder, found from this script's own address
const SITE_ROOT = new URL(".", document.currentScript.src).href;

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const links = NAV_LINKS
      .map((link) => `<a href="${SITE_ROOT + link.path}">${link.label}</a>`)
      .join("\n");

    this.innerHTML = `
      <header>
        <a class="site-name" href="${SITE_ROOT}index.html">
          <img src="${SITE_ROOT}favicon.png" alt="" class="site-logo">
          Minahil Faisal
        </a>
        <nav>
          ${links}
        </nav>
      </header>
    `;
  }
}

customElements.define("site-header", SiteHeader);

// Give every page the logo in its browser tab, too
if (!document.querySelector('link[rel="icon"]')) {
  const icon = document.createElement("link");
  icon.rel = "icon";
  icon.type = "image/png";
  icon.href = SITE_ROOT + "favicon.png";
  document.head.appendChild(icon);
}

// ===========================================================
// explainer: an AI chat bubble on every page.
// The assistant and its settings live in projects/iat-806/project/explainer/.
// ===========================================================
(function loadExplainer() {
  const add = (path) =>
    new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SITE_ROOT + path;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  const isLocal = ["localhost", "127.0.0.1"].includes(location.hostname);

  add("projects/iat-806/project/explainer/explainer.js")
    // The dev key file only exists on your computer; skip it if missing
    .then(() => (isLocal ? add("projects/iat-806/project/explainer/dev-key.local.js").catch(() => {}) : null))
    .then(() => add("projects/iat-806/project/explainer/config.js"))
    .catch((error) => console.warn("explainer did not load:", error));
})();
