// Curriculum data for the Learn Full-Stack site.
// Each track has an intro module with real lessons plus a roadmap of upcoming topics.

/** Difficulty tier for a lesson or a roadmap group. */
export type Level = "Basics" | "Intermediate" | "Advanced";

export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "code"; lang: string; code: string }
  | { type: "list"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "callout"; variant: "tip" | "info" | "warn"; text: string }
  | { type: "quiz"; question: string; options: string[]; answer: number; explanation: string }
  // Interactive blocks (rendered as client components):
  | { type: "flip"; title?: string; cards: { front: string; back: string }[] }
  | { type: "steps"; title?: string; items: { label: string; detail: string }[] }
  | { type: "try"; label?: string; prompt: string; lang?: string; question: string; reveal: string }
  // A runnable in-browser sandbox. Currently HTML/CSS/JS — combine the three into a live iframe.
  | { type: "lab"; title?: string; html?: string; css?: string; js?: string; instructions?: string };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  minutes: number;
  /** Difficulty tier. Defaults to "Basics" when omitted. */
  level?: Level;
  body: Block[];
  /** Optional end-of-lesson recap — 2-4 short bullets for active recall. */
  recap?: string[];
  /** Optional starter for the side practice pane. If unset, a per-track default is used. */
  practice?: { html?: string; css?: string; js?: string; hint?: string };
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  brief: string;
  level: Level;
  /** Acceptance criteria — the checklist that says it's done. */
  criteria: string[];
  /** Optional 'go further' ideas once the criteria are met. */
  stretch?: string[];
  /** Hint at where to start (a stack, a starter template, a URL). */
  starter?: string;
};

export type Module = {
  slug: string;
  title: string;
  summary: string;
  /** Difficulty tier the module sits at. Defaults to "Basics" when omitted. */
  level?: Level;
  lessons: Lesson[];
};

export type Track = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  description: string;
  emoji: string;
  /** tailwind gradient utility classes, e.g. "from-orange-500 to-pink-500" */
  gradient: string;
  level: "Beginner" | "Beginner → Intermediate" | "Intermediate";
  hours: number;
  /** "core" = a language/framework track; "supporting" = a cross-cutting skill. Defaults to core. */
  category?: "core" | "supporting";
  prerequisites: string[];
  modules: Module[];
  /** Hands-on project briefs you can build to consolidate the track. */
  projects?: Project[];
};

/* ----------------------------------------------------------------------- */
/* HTML & CSS                                                              */
/* ----------------------------------------------------------------------- */

const htmlCss: Track = {
  slug: "html-css",
  title: "HTML & CSS",
  short: "HTML & CSS",
  tagline: "The structure and style of every web page.",
  description:
    "Learn how the web is built from the ground up — semantic HTML for content, and CSS for layout, color, and responsive design. This is step one of full-stack development.",
  emoji: "🎨",
  gradient: "from-orange-500 to-pink-500",
  level: "Beginner",
  hours: 8,
  prerequisites: [],
  modules: [
    {
      slug: "foundations",
      title: "HTML & CSS Foundations",
      summary: "From how a browser loads a page to building styled, responsive layouts.",
      lessons: [
        {
          slug: "how-the-web-works",
          title: "How the Web Works",
          summary: "Clients, servers, HTTP, and what actually happens when you visit a URL.",
          minutes: 8,
          body: [
            { type: "p", text: "Before writing a line of code, it helps to know what happens when you type a URL into a browser. Every web request is a conversation between a client (your browser) and a server (a computer somewhere that holds the website's files)." },
            { type: "h", text: "The request/response cycle" },
            { type: "ol", items: [
              "You enter https://example.com in the browser.",
              "DNS translates example.com into an IP address (like a phone number for the server).",
              "Your browser opens a connection and sends an HTTP request: 'GET / please'.",
              "The server responds with an HTTP response: a status code (200 OK), headers, and a body (usually HTML).",
              "The browser parses the HTML, then requests any CSS, JavaScript, and images it references.",
              "The browser renders everything into the page you see.",
            ] },
            { type: "callout", variant: "info", text: "Frontend code runs in the browser (HTML, CSS, JS). Backend code runs on the server (Node.js, Python, databases). Full-stack means you can do both." },
            { type: "h", text: "The three frontend languages" },
            { type: "list", items: [
              "HTML — the content and structure (headings, paragraphs, lists, forms).",
              "CSS — the presentation (colors, spacing, layout, animations).",
              "JavaScript — the behavior (clicks, data fetching, interactivity).",
            ] },
            { type: "p", text: "A useful analogy: HTML is the skeleton, CSS is the skin and clothes, and JavaScript is the muscles that make it move." },
            { type: "quiz", question: "What does a server send back in the body of a typical HTTP response for a web page?", options: ["A database", "HTML", "An IP address", "A DNS record"], answer: 1, explanation: "The server responds with HTML in the body; the browser then requests linked CSS, JS, and images." },
          ],
          recap: [
            "A URL becomes a server via DNS, which maps the human name to an IP address.",
            "Browser → server is a single HTTP request/response: status code, headers, and a body.",
            "Frontend code runs in the browser; backend code runs on the server. Full-stack = both.",
          ],
        },
        {
          slug: "first-html-page",
          title: "Your First HTML Page",
          summary: "Tags, elements, attributes, and the document structure every page needs.",
          minutes: 12,
          body: [
            { type: "p", text: "HTML (HyperText Markup Language) describes content using tags. A tag wraps content to give it meaning: <h1> for a top-level heading, <p> for a paragraph, <a> for a link." },
            { type: "h", text: "The skeleton of every page" },
            { type: "code", lang: "html", code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello, web!</h1>
    <p>This is my first HTML page.</p>
    <a href="https://developer.mozilla.org">Learn more on MDN</a>
  </body>
</html>` },
            { type: "list", items: [
              "<!DOCTYPE html> — tells the browser this is modern HTML.",
              "<head> — metadata: title, character set, viewport, links to CSS.",
              "<body> — everything the user actually sees.",
              "Attributes like href=\"...\" and lang=\"en\" configure an element.",
            ] },
            { type: "h", text: "Semantic elements" },
            { type: "p", text: "Use elements that describe meaning, not just appearance. This helps screen readers, SEO, and other developers." },
            { type: "code", lang: "html", code: `<header>
  <nav>...</nav>
</header>
<main>
  <article>
    <h2>Blog post title</h2>
    <p>Post content...</p>
  </article>
</main>
<footer>© 2026</footer>` },
            { type: "callout", variant: "tip", text: "Save the skeleton above as index.html and open it in your browser by double-clicking the file. No tools required to start." },
            { type: "lab", title: "Try it: your first page", instructions: "Inside the <body>, add an <h2> with the text \"What I'm learning\", then a <ul> with three <li> items. Watch the preview update as you type.", html: `<h1>Hello, web!</h1>
<p>This is my first HTML page. Time to add some structure.</p>

<!-- Add your <h2> and <ul> here -->` },
            { type: "quiz", question: "Which section of an HTML document holds the visible content?", options: ["<head>", "<meta>", "<body>", "<title>"], answer: 2, explanation: "<body> contains visible content; <head> holds metadata like the title and viewport tag." },
          ],
          recap: [
            "Every page has the same skeleton: `<!DOCTYPE>`, `<html>`, `<head>` (metadata), `<body>` (content).",
            "Attributes (`href=\"…\"`, `lang=\"en\"`) configure an element — they go inside the opening tag.",
            "Pick semantic tags (`<header>`, `<main>`, `<article>`) over generic `<div>` — they tell screen readers and search engines what the content IS.",
          ],
        },
        {
          slug: "styling-with-css",
          title: "Styling with CSS",
          summary: "Selectors, the box model, colors, and how the cascade decides what wins.",
          minutes: 14,
          body: [
            { type: "p", text: "CSS (Cascading Style Sheets) controls how HTML looks. You write rules: a selector picks elements, and a declaration block sets properties." },
            { type: "code", lang: "css", code: `/* selector { property: value; } */
h1 {
  color: #1e293b;
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.card {
  padding: 1.5rem;
  border-radius: 12px;
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}` },
            { type: "h", text: "Common selectors" },
            { type: "list", items: [
              "h1 — every <h1> element (type selector).",
              ".card — every element with class=\"card\" (class selector).",
              "#hero — the element with id=\"hero\" (id selector).",
              "nav a — <a> elements inside a <nav> (descendant selector).",
            ] },
            { type: "h", text: "The box model" },
            { type: "p", text: "Every element is a box made of four layers, from inside out: content → padding → border → margin. Understanding this is the key to spacing things correctly." },
            { type: "code", lang: "css", code: `/* Make every box include padding & border in its width — almost always what you want */
*, *::before, *::after {
  box-sizing: border-box;
}` },
            { type: "h", text: "The cascade & specificity" },
            { type: "p", text: "When multiple rules target the same element, CSS picks a winner by specificity (id > class > type) and then source order (later wins). Avoid !important — it's a sign the cascade is fighting you." },
            { type: "callout", variant: "info", text: "Link a stylesheet in your HTML <head>: <link rel=\"stylesheet\" href=\"styles.css\" />" },
            { type: "quiz", question: "In the box model, which layer is the transparent space OUTSIDE the border?", options: ["padding", "content", "margin", "outline"], answer: 2, explanation: "Margin is the space outside the border; padding is the space between content and border." },
          ],
        },
        {
          slug: "flexbox-and-grid",
          level: "Intermediate",
          title: "Layouts with Flexbox & Grid",
          summary: "The two modern layout systems that replaced floats and table hacks.",
          minutes: 16,
          body: [
            { type: "p", text: "Flexbox lays items out in one dimension (a row or a column). CSS Grid lays them out in two dimensions (rows and columns at once). Together they handle 99% of layouts." },
            { type: "h", text: "Flexbox: a centered navbar" },
            { type: "code", lang: "css", code: `.navbar {
  display: flex;
  align-items: center;        /* vertical centering */
  justify-content: space-between; /* push items to the edges */
  gap: 1rem;
}` },
            { type: "h", text: "Grid: a responsive card layout" },
            { type: "code", lang: "css", code: `.cards {
  display: grid;
  /* as many 250px+ columns as fit, then wrap */
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}` },
            { type: "h", text: "When to use which" },
            { type: "list", items: [
              "Use Flexbox for components: navbars, button groups, a row of badges.",
              "Use Grid for page layouts: sidebars, dashboards, photo galleries.",
              "They nest happily — a grid cell can contain a flex row.",
            ] },
            { type: "callout", variant: "tip", text: "The single most-used trick: `display: flex; align-items: center; justify-content: center;` perfectly centers a child both horizontally and vertically." },
            { type: "lab", title: "Try it: a centered navbar with Flexbox", instructions: "The navbar uses `display: flex`. Make the logo sit on the LEFT and the links sit on the RIGHT — try `justify-content: space-between`. Then center them vertically with `align-items: center`.", html: `<header class="navbar">
  <div class="logo">⌘ Site</div>
  <nav>
    <a href="#">Home</a>
    <a href="#">Docs</a>
    <a href="#">About</a>
  </nav>
</header>`, css: `body { font-family: system-ui, sans-serif; margin: 0; padding: 1.5rem; }

.navbar {
  display: flex;
  /* TODO: align-items + justify-content */
  gap: 1rem;
  padding: .75rem 1rem;
  background: #0f172a;
  color: white;
  border-radius: .5rem;
}
.logo { font-weight: 700; }
.navbar nav { display: flex; gap: 1rem; }
.navbar a { color: #cbd5e1; text-decoration: none; }
.navbar a:hover { color: white; }` },
            { type: "quiz", question: "Which layout system is designed for two-dimensional layouts (rows AND columns together)?", options: ["Flexbox", "CSS Grid", "Floats", "Tables"], answer: 1, explanation: "CSS Grid is two-dimensional. Flexbox handles one dimension at a time (a row or a column)." },
          ],
        },
      ],
    },
    {
      slug: "responsive-polished-accessible",
      title: "Responsive, Polished & Accessible CSS",
      summary: "Make pages adapt to every screen, look alive, and work for every user.",
      level: "Intermediate",
      lessons: [
        {
          slug: "responsive-design",
          title: "Responsive Design with Media Queries",
          summary: "Mobile-first CSS, fluid type with clamp(), and the newer container queries.",
          minutes: 13,
          level: "Intermediate",
          body: [
            { type: "p", text: "A site is responsive when its layout adapts to the screen — from a 360px phone to a 1440px laptop. The main tool is the media query: a block of CSS that only applies at certain widths." },
            { type: "code", lang: "css", code: `/* mobile-first: base styles for small screens */
.card { padding: 1rem; }

/* at 640px and up, give cards more room */
@media (min-width: 640px) {
  .card { padding: 1.5rem; }
}` },
            { type: "h", text: "Mobile-first, in three breakpoints" },
            { type: "list", items: [
              "Write the small-screen styles first, plain (no media query).",
              "Add `@media (min-width: ...)` to layer on changes for larger screens.",
              "Typical breakpoints: 640px, 768px, 1024px. Pick what your layout needs, not abstract device sizes.",
            ] },
            { type: "h", text: "Fluid type with clamp()" },
            { type: "code", lang: "css", code: `h1 {
  /* never below 1.75rem, scales with the viewport, never above 3rem */
  font-size: clamp(1.75rem, 4vw + 1rem, 3rem);
}` },
            { type: "h", text: "Container queries: respond to the container, not the page" },
            { type: "p", text: "A media query asks 'how wide is the viewport?'. A container query asks 'how wide is my parent?' — finally letting components adapt to their context, like a card that's in a sidebar today and a hero tomorrow." },
            { type: "code", lang: "css", code: `.cards > * { container-type: inline-size; }

@container (min-width: 400px) {
  .card { display: grid; grid-template-columns: 1fr 2fr; }
}` },
            { type: "callout", variant: "tip", text: "Test by dragging the browser's edge slowly — not just at the named breakpoints. Layout bugs hide in the in-between." },
            { type: "quiz", question: "What's the advantage of mobile-first (base styles for small screens, then media queries to enlarge)?", options: ["It's the only way that works on iOS", "Default styles cover the simplest case; you progressively enhance for bigger viewports — less code, fewer overrides", "Phones run CSS faster", "Tailwind requires it"], answer: 1, explanation: "Starting with the small-screen layout means each media query only ADDS the changes a bigger screen needs — fewer unset/override declarations, and small devices get the lightest CSS path." },
          ],
        },
        {
          slug: "polished-ui",
          title: "Polished UI: Transitions, Transforms & Dark Mode",
          summary: "Animations that breathe, decorative effects, and theming with CSS variables.",
          minutes: 13,
          level: "Intermediate",
          body: [
            { type: "p", text: "The gap between a homemade-looking page and a polished one is usually a thin layer of motion and theming. None of it requires JavaScript." },
            { type: "h", text: "Transitions: free motion" },
            { type: "code", lang: "css", code: `.btn {
  background: #0ea5e9;
  transform: translateY(0);
  transition: background 150ms ease, transform 150ms ease;
}
.btn:hover {
  background: #38bdf8;
  transform: translateY(-1px);
}` },
            { type: "p", text: "`transition` is your default move: any property that changes (color, transform, opacity) smoothly animates instead of snapping. Keep durations short (~150–250ms) and stick to a few easings (`ease`, `ease-out`)." },
            { type: "h", text: "Transforms — move, scale, rotate without reflowing the page" },
            { type: "code", lang: "css", code: `.icon { transition: transform 200ms ease; }
.icon:hover { transform: scale(1.1) rotate(-4deg); }` },
            { type: "h", text: "Dark mode with CSS custom properties" },
            { type: "code", lang: "css", code: `:root { --bg: white; --text: #0f172a; }
[data-theme="dark"] { --bg: #0b1120; --text: #e2e8f0; }

body { background: var(--bg); color: var(--text); }` },
            { type: "callout", variant: "tip", text: "Respect users who disabled motion in their OS: wrap big transitions in `@media (prefers-reduced-motion: no-preference) { ... }`." },
            { type: "lab", title: "Try it: a button that feels alive", instructions: "Add a hover state to .btn that translates it up by 1px and brightens the background. Then try changing the transition duration from 150ms to 400ms and feel the difference.", html: `<button class="btn">Sign in</button>`, css: `body { display: grid; place-items: center; min-height: 200px; background: #0f172a; font-family: system-ui, sans-serif; }

.btn {
  background: #0ea5e9;
  color: white;
  border: 0;
  font-size: 15px;
  font-weight: 600;
  padding: .7rem 1.4rem;
  border-radius: .5rem;
  cursor: pointer;
  transition: background 150ms ease, transform 150ms ease;
}

/* TODO: add a :hover state */` },
            { type: "quiz", question: "Why prefer `transform: translateY(...)` over animating `top` for a hover bump?", options: ["transform is shorter", "transform is hardware-accelerated and skips layout — much smoother", "top doesn't work on most browsers", "They're identical"], answer: 1, explanation: "Changing `top` invalidates layout (reflow). `transform` is composited by the GPU and skips layout entirely — visibly smoother, especially on lower-end devices." },
          ],
        },
        {
          slug: "accessibility-and-semantics",
          title: "Accessibility & Semantic HTML",
          summary: "Landmarks, focus & keyboards, color contrast, and using ARIA sparingly.",
          minutes: 12,
          level: "Intermediate",
          body: [
            { type: "p", text: "Accessibility (a11y) means your site works for keyboard users, screen readers, low vision, slow connections, and one-handed phone users. A lot of it is free if you use semantic HTML and don't fight the browser's defaults." },
            { type: "h", text: "Semantic landmarks" },
            { type: "code", lang: "html", code: `<header><nav>...</nav></header>
<main>
  <article>
    <h1>Post title</h1>
    <p>...</p>
  </article>
</main>
<footer>© 2026</footer>` },
            { type: "p", text: "Screen readers expose `<nav>`, `<main>`, `<header>`, `<footer>`, `<article>`, `<aside>` as navigable landmarks. A page made of `<div>`s tells assistive tech nothing." },
            { type: "h", text: "Focus, keyboards & color" },
            { type: "list", items: [
              "Never remove the focus outline without replacing it. Keyboard users need to see where they are.",
              "Use real `<button>` and `<a>` — keyboard-operable by default. A `<div onClick>` is not.",
              "Body text should hit WCAG AA contrast: 4.5:1 against its background (3:1 for large text). DevTools shows the ratio right in the color picker.",
            ] },
            { type: "callout", variant: "info", text: "Use ARIA only when HTML can't say it. 'No ARIA is better than bad ARIA.' An icon-only button needs `aria-label`; a `<button>` already announces its role." },
            { type: "callout", variant: "warn", text: "Quick wins: use headings in order (`<h1>` then `<h2>`s), give every `<img>` a meaningful `alt` (or `alt=\"\"` if decorative), and label every form input with a `<label>`." },
            { type: "quiz", question: "Which is the more accessible way to make text clickable?", options: ["<div onClick={go}>Open</div>", "<a href=\"/page\">Open</a>", "<span onClick={go} role=\"button\">Open</span>", "All are equivalent"], answer: 1, explanation: "An `<a>` (or `<button>`) is keyboard-focusable, announces its role to screen readers, supports right-click / open-in-new-tab, and works without JS. The div/span versions need a pile of ARIA + keyboard handlers to even approximate that." },
          ],
        },
      ],
    },
    {
      slug: "modern-css-workflow",
      title: "Modern CSS Workflow",
      summary: "Custom properties, native nesting, Tailwind, and CSS Modules — production-grade CSS.",
      level: "Advanced",
      lessons: [
        {
          slug: "modern-css-workflow",
          title: "Custom Properties, Nesting, Tailwind & CSS Modules",
          summary: "How CSS is actually written in real codebases — variables, scoping, utility-first.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "Real CSS in real codebases isn't a single styles.css; it's a system. Four modern pieces show up everywhere: custom properties for theming, nesting (native or via Sass) for organization, Tailwind for utility-first speed, and CSS Modules for scoped class names." },
            { type: "h", text: "CSS custom properties: the runtime variable" },
            { type: "code", lang: "css", code: `:root {
  --color-accent: oklch(70% 0.15 250);
  --radius-md: 0.75rem;
  --shadow-card: 0 1px 3px rgba(0, 0, 0, 0.08);
}
.card { border-radius: var(--radius-md); box-shadow: var(--shadow-card); }` },
            { type: "p", text: "Unlike Sass variables (compile-time text replacement), custom properties live in the cascade — JavaScript can read/update them, themes can override them per scope, media queries can swap them." },
            { type: "h", text: "Native nesting (and a word on Sass)" },
            { type: "code", lang: "css", code: `.card {
  padding: 1rem;
  & .title { font-weight: 600; }
  &:hover { background: var(--hover); }
  @media (min-width: 640px) { padding: 1.5rem; }
}` },
            { type: "p", text: "Sass adds the same nesting plus mixins, functions, and `@use`. Native CSS nesting now covers most of what made Sass essential." },
            { type: "h", text: "Tailwind: utility-first" },
            { type: "code", lang: "html", code: `<div class="rounded-xl bg-white p-4 shadow-sm hover:bg-slate-50 sm:p-6">
  <h3 class="font-semibold">Title</h3>
</div>` },
            { type: "list", items: [
              "Tailwind ships hundreds of tiny single-purpose classes (`p-4`, `text-slate-500`, `hover:bg-slate-50`).",
              "You compose them in markup; the build strips classes you don't use.",
              "Markup gets noisy — extract repeated combos into components (in React/Vue/Svelte), not into CSS classes.",
            ] },
            { type: "h", text: "CSS Modules: scoped without a framework" },
            { type: "code", lang: "javascript", code: `// Card.module.css → CSS Modules hash class names per file
.card { padding: 1rem; }

// Card.jsx
import styles from "./Card.module.css";
<div className={styles.card}>…</div>   // becomes class="Card_card__a8f31"` },
            { type: "callout", variant: "tip", text: "Picking one: Tailwind for app UI you ship fast; CSS Modules when you want familiar CSS scoped per component; custom properties for theming regardless. They mix happily." },
            { type: "quiz", question: "What's a key advantage of CSS custom properties over Sass variables?", options: ["They're typed", "They're runtime values — JS can read/update them, themes can override per scope, media queries can swap them", "They're shorter to type", "Sass variables don't exist anymore"], answer: 1, explanation: "Sass variables are compile-time text replacement; once the CSS is built they're gone. Custom properties live in the cascade at runtime, which is what makes dark mode toggles and per-component theming so clean." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* JavaScript                                                              */
/* ----------------------------------------------------------------------- */

const javascript: Track = {
  slug: "javascript",
  title: "JavaScript",
  short: "JavaScript",
  tagline: "The programming language of the web — front to back.",
  description:
    "JavaScript runs in every browser and, via Node.js, on servers too. Master the core language: variables, functions, data structures, the DOM, and asynchronous code.",
  emoji: "⚡",
  gradient: "from-yellow-400 to-amber-500",
  level: "Beginner",
  hours: 14,
  prerequisites: ["html-css"],
  modules: [
    {
      slug: "essentials",
      title: "JavaScript Essentials",
      summary: "The core building blocks you'll use in every project, browser or server.",
      lessons: [
        {
          slug: "variables-and-types",
          title: "Variables, Types & Operators",
          summary: "let vs const, primitive types, template literals, and equality.",
          minutes: 12,
          body: [
            { type: "p", text: "A variable is a named container for a value. In modern JavaScript you declare them with const (can't be reassigned) or let (can be). Avoid var." },
            { type: "code", lang: "js", code: `const name = "Ada";        // string
let count = 0;             // number
const isActive = true;     // boolean
const nothing = null;      // intentional empty value
let notAssigned;           // undefined

count = count + 1;         // ok — declared with let
// name = "Grace";         // ❌ TypeError: Assignment to constant variable` },
            { type: "h", text: "The primitive types" },
            { type: "list", items: [
              "string — text: \"hello\", 'hi', `templates`",
              "number — 42, 3.14, -1 (no separate int/float)",
              "boolean — true / false",
              "null and undefined — 'no value'",
              "bigint and symbol — rare, you can ignore them at first",
            ] },
            { type: "h", text: "Template literals" },
            { type: "code", lang: "js", code: `const user = "Ada";
const items = 3;
console.log(\`\${user} has \${items} item\${items === 1 ? "" : "s"}\`);
// "Ada has 3 items"` },
            { type: "callout", variant: "warn", text: "Always compare with === and !== (strict equality). The loose == does type coercion and causes bugs: 0 == \"\" is true, 0 === \"\" is false." },
            { type: "quiz", question: "Which keyword declares a variable that cannot be reassigned?", options: ["var", "let", "const", "static"], answer: 2, explanation: "const prevents reassignment. (Note: a const object's *properties* can still change — only the binding is fixed.)" },
          ],
          recap: [
            "Default to `const`; use `let` only when you genuinely reassign. Avoid `var`.",
            "Six primitive types worth knowing: string, number, boolean, null, undefined, bigint.",
            "`null` is a deliberate empty value; `undefined` means 'never set'. Different bugs in production.",
          ],
        },
        {
          slug: "functions-and-scope",
          title: "Functions & Scope",
          summary: "Declarations, arrow functions, parameters, return values, and block scope.",
          minutes: 13,
          body: [
            { type: "p", text: "Functions are reusable blocks of logic. They take inputs (parameters), do something, and usually return a value." },
            { type: "code", lang: "js", code: `// Function declaration
function add(a, b) {
  return a + b;
}

// Arrow function — concise, great for callbacks
const multiply = (a, b) => a * b;

// Default parameters
const greet = (name = "friend") => \`Hello, \${name}!\`;

add(2, 3);        // 5
multiply(4, 5);   // 20
greet();          // "Hello, friend!"` },
            { type: "h", text: "Functions are values" },
            { type: "p", text: "You can store functions in variables, pass them to other functions, and return them. Functions passed as arguments are called callbacks — the backbone of array methods and event handling." },
            { type: "code", lang: "js", code: `const numbers = [1, 2, 3, 4];
const doubled = numbers.map((n) => n * 2);   // [2, 4, 6, 8]
const evens = numbers.filter((n) => n % 2 === 0); // [2, 4]
const total = numbers.reduce((sum, n) => sum + n, 0); // 10` },
            { type: "h", text: "Scope" },
            { type: "list", items: [
              "Variables declared with let/const live inside the nearest { } block.",
              "Inner scopes can read outer variables; outer scopes cannot read inner ones.",
              "A function that 'remembers' variables from where it was defined is a closure.",
            ] },
            { type: "quiz", question: "What is a callback?", options: ["A function passed as an argument to another function", "A way to call a server", "A variable that holds a number", "A type of loop"], answer: 0, explanation: "A callback is a function passed into another function so it can be invoked later — e.g. the function you pass to array.map() or addEventListener()." },
          ],
        },
        {
          slug: "arrays-and-objects",
          level: "Intermediate",
          title: "Arrays, Objects & Loops",
          summary: "Storing collections, accessing data, iterating, and destructuring.",
          minutes: 14,
          body: [
            { type: "p", text: "Arrays hold ordered lists. Objects hold labeled key/value pairs. Almost all real data is some combination of the two." },
            { type: "code", lang: "js", code: `const fruits = ["apple", "banana", "cherry"];
fruits[0];          // "apple"
fruits.length;      // 3
fruits.push("date"); // add to end

const user = {
  name: "Ada",
  age: 36,
  skills: ["math", "engines"],
};
user.name;          // "Ada"
user["age"];        // 36
user.email = "ada@example.com"; // add a property` },
            { type: "h", text: "Looping" },
            { type: "code", lang: "js", code: `// for...of — iterate values
for (const fruit of fruits) {
  console.log(fruit);
}

// forEach — same idea, callback style
fruits.forEach((fruit, index) => console.log(index, fruit));

// for...in / Object.entries — iterate object keys
for (const [key, value] of Object.entries(user)) {
  console.log(key, "=", value);
}` },
            { type: "h", text: "Destructuring & spread" },
            { type: "code", lang: "js", code: `const { name, age } = user;          // pull properties into variables
const [first, second] = fruits;      // pull array items by position
const copy = { ...user, age: 37 };   // shallow copy with one field changed
const more = [...fruits, "elderberry"]; // new array with extra item` },
            { type: "callout", variant: "tip", text: "Prefer creating new arrays/objects (map, filter, spread) over mutating existing ones. It makes code easier to reason about — and it's how React expects you to work." },
            { type: "quiz", question: "What does `const { name } = user;` do?", options: ["Creates an object with a name key", "Deletes the name property", "Creates a variable `name` holding `user.name`", "Renames the user variable"], answer: 2, explanation: "That's object destructuring — it pulls the `name` property out of `user` into a standalone variable called `name`." },
          ],
        },
        {
          slug: "dom-and-events",
          level: "Intermediate",
          title: "The DOM & Events",
          summary: "Selecting elements, changing the page, and responding to user actions.",
          minutes: 15,
          body: [
            { type: "p", text: "When the browser loads HTML, it builds the DOM (Document Object Model) — a live tree of objects representing the page. JavaScript can read and change that tree, and the page updates instantly." },
            { type: "code", lang: "js", code: `// Select elements
const title = document.querySelector("h1");
const buttons = document.querySelectorAll("button");

// Change content & styles
title.textContent = "Updated!";
title.classList.add("highlight");

// Create and insert an element
const li = document.createElement("li");
li.textContent = "New item";
document.querySelector("ul").appendChild(li);` },
            { type: "h", text: "Listening for events" },
            { type: "code", lang: "js", code: `const button = document.querySelector("#like");
let likes = 0;

button.addEventListener("click", () => {
  likes++;
  button.textContent = \`♥ \${likes}\`;
});

const input = document.querySelector("#search");
input.addEventListener("input", (event) => {
  console.log("User typed:", event.target.value);
});` },
            { type: "h", text: "Common events" },
            { type: "list", items: [
              "click — a button or link is clicked",
              "input / change — a form field's value changes",
              "submit — a form is submitted (call event.preventDefault() to handle it yourself)",
              "keydown / keyup — keyboard activity",
              "DOMContentLoaded — the HTML is fully parsed",
            ] },
            { type: "callout", variant: "info", text: "Frameworks like React exist because manually updating the DOM gets messy fast. But understanding the DOM makes you a better React developer — React is 'just' a smarter way to do the above." },
            { type: "lab", title: "Try it: wire a button to a counter", instructions: "Fill in the click handler so that pressing the button increments the number shown on the page.", html: `<p>Clicked <span id="count">0</span> times.</p>
<button id="bump">Click me</button>`, css: `body { font-family: system-ui, sans-serif; padding: 1.5rem; }
button { font: inherit; padding: .5rem 1rem; border-radius: .375rem; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }
button:hover { background: #e2e8f0; }
#count { font-weight: 700; }`, js: `const countEl = document.querySelector("#count");
const button = document.querySelector("#bump");
let count = 0;

button.addEventListener("click", () => {
  // TODO: increment 'count' and update countEl.textContent
});` },
            { type: "quiz", question: "How do you make a button run code when it's clicked?", options: ["button.onPress(fn)", "button.addEventListener(\"click\", fn)", "button.click = fn()", "document.click(button, fn)"], answer: 1, explanation: "element.addEventListener(\"click\", handler) registers a function to run on each click." },
          ],
        },
      ],
    },
    {
      slug: "async-and-deeper-js",
      title: "Async & Deeper JavaScript",
      summary: "Promises, async/await, closures, this, classes, and modules — the language for real.",
      level: "Intermediate",
      lessons: [
        {
          slug: "async-javascript",
          title: "Asynchronous JavaScript (Promises & async/await)",
          summary: "Callbacks → Promises → async/await, plus error handling that actually works.",
          minutes: 16,
          level: "Intermediate",
          body: [
            { type: "p", text: "JavaScript runs single-threaded — only one thing at a time. Long operations (network calls, timers, file reads) would freeze everything if they blocked, so they're asynchronous: you start them, then the result arrives later." },
            { type: "h", text: "From callbacks to Promises" },
            { type: "code", lang: "javascript", code: `// Old style: callbacks nest
getUser(1, (err, user) => {
  if (err) return handle(err);
  getPosts(user.id, (err, posts) => { /* ...nested deeper... */ });
});

// Promise style: chain instead of nest
getUser(1)
  .then((user) => getPosts(user.id))
  .then((posts) => render(posts))
  .catch(handle);` },
            { type: "p", text: "A Promise represents a future value. It starts pending, then settles as fulfilled (`.then(value)`) or rejected (`.catch(error)`)." },
            { type: "h", text: "async / await: Promises that read like sync code" },
            { type: "code", lang: "javascript", code: `async function loadFeed(userId) {
  try {
    const user = await getUser(userId);
    const posts = await getPosts(user.id);
    return posts;
  } catch (err) {
    console.error("Failed to load feed:", err);
    return [];
  }
}` },
            { type: "list", items: [
              "`await` only works inside an `async` function (or at the top level of a module).",
              "`async` functions always return a Promise — the caller `await`s them too.",
              "`try / catch` around `await` is the async version of error handling — it catches both throws and rejected Promises.",
            ] },
            { type: "h", text: "Running things in parallel" },
            { type: "code", lang: "javascript", code: `// Sequential — waits for each, total ≈ a + b
const a = await getUser(1);
const b = await getUser(2);

// Parallel — both start at once, total ≈ max(a, b)
const [u1, u2] = await Promise.all([getUser(1), getUser(2)]);` },
            { type: "try", label: "Predict it", lang: "javascript", prompt: `async function load() {
  console.log("1");
  const data = await fetch("/api/x").then(r => r.json());
  console.log("2", data);
}
console.log("A");
load();
console.log("B");`, question: "In what order do the logs appear?", reveal: "A, 1, B, 2 ... — `load()` starts, runs `console.log(\"1\")` synchronously, then hits `await` and YIELDS. Control returns to the caller, which logs B. The fetch eventually resolves and 2 prints later. `await` doesn't block the program; it suspends the async function." },
            { type: "callout", variant: "warn", text: "Don't forget to `await` a Promise. `const data = fetch(...).json();` (no await) leaves `data` as a Promise, and downstream code blows up with 'is not a function'. ESLint's `no-floating-promises` rule catches this." },
            { type: "quiz", question: "Which pair of calls runs in parallel?", options: ["await a(); await b();", "Promise.all([a(), b()])", "a().then(b)", "for (const f of [a, b]) await f();"], answer: 1, explanation: "`Promise.all([a(), b()])` invokes both functions immediately (kicking off both operations) and then awaits both. The others wait for one to finish before starting the next." },
          ],
        },
        {
          slug: "deeper-language-features",
          title: "Closures, `this`, Classes & Modules",
          summary: "Four language features that show up everywhere once you read real JavaScript.",
          minutes: 15,
          level: "Intermediate",
          body: [
            { type: "p", text: "These four features sit just past the basics — and every JS codebase uses them. Knowing each one cold makes other people's code suddenly readable." },
            { type: "h", text: "Closures: functions that remember" },
            { type: "code", lang: "javascript", code: `function makeCounter() {
  let count = 0;
  return () => ++count;     // inner function keeps a reference to \`count\`
}

const tick = makeCounter();
tick(); tick(); tick();      // 1, 2, 3 — \`count\` survives between calls` },
            { type: "p", text: "A closure is a function bundled with the variables it had access to where it was created. That's how callbacks 'remember' state, how React hooks work, and how private-ish data is kept in modules." },
            { type: "h", text: "`this` — easy to misuse, easy to fix" },
            { type: "list", items: [
              "Arrow functions don't get their own `this` — they inherit it from where they were defined. Use them for callbacks.",
              "Regular `function` and methods get `this` from how they're CALLED: `obj.fn()` makes `this === obj`; `const f = obj.fn; f()` loses it.",
              "If `this` ever surprises you, switch the callback to an arrow function or `.bind(this)`.",
            ] },
            { type: "h", text: "Classes (sugar over prototypes)" },
            { type: "code", lang: "javascript", code: `class User {
  constructor(name) { this.name = name; }
  greet()          { return \`Hi, I'm \${this.name}.\`; }
  static fromJSON(j) { return new User(j.name); }
}

const ada = new User("Ada");
ada.greet();` },
            { type: "p", text: "Under the hood JS uses prototypes, but you rarely write them directly anymore — `class` is the readable face. For pure functional code, plain objects + functions are often clearer than classes." },
            { type: "h", text: "Modules: import / export" },
            { type: "code", lang: "javascript", code: `// math.js
export function add(a, b) { return a + b; }
export const PI = 3.14159;
export default function multiply(a, b) { return a * b; }

// app.js
import multiply, { add, PI } from "./math.js";` },
            { type: "callout", variant: "info", text: "ESM (the `import`/`export` you see above) is the standard. CommonJS (`require`/`module.exports`) still appears in older Node code. Most projects mix them via a bundler or Node's interop." },
            { type: "quiz", question: "Why do arrow functions help with the `this` problem?", options: ["They're faster", "They don't get their own `this` — they inherit it from where they were defined, so callbacks keep the outer `this`", "They auto-bind to window", "Arrow functions don't use `this` at all"], answer: 1, explanation: "Regular functions resolve `this` from how they're CALLED (often losing the original `this` in callbacks). Arrow functions capture the `this` of the surrounding scope at definition time, which is what you usually want inside class methods and event handlers." },
          ],
        },
      ],
    },
    {
      slug: "modern-js-toolkit-tooling",
      title: "Modern JS Toolkit & Tooling",
      summary: "The pragmatic language features and the ecosystem you ship code with.",
      level: "Advanced",
      lessons: [
        {
          slug: "modern-js-toolkit",
          title: "Modern JS Toolkit: ?., ??, array methods, iterators, regex",
          summary: "Small features with outsized payoff for everyday code.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "A handful of features you'll reach for constantly once you know them: safe property access, sensible defaults, and the array methods that replace 90% of for-loops." },
            { type: "h", text: "Optional chaining `?.` and nullish coalescing `??`" },
            { type: "code", lang: "javascript", code: `// without: brittle
const city = user && user.address && user.address.city;

// with optional chaining: short-circuits on null/undefined
const city = user?.address?.city;

// fall back ONLY for null/undefined (not "" or 0)
const limit = options.limit ?? 10;` },
            { type: "h", text: "Array & object methods you'll actually use" },
            { type: "code", lang: "javascript", code: `numbers.map((n) => n * 2);             // transform each
numbers.filter((n) => n > 0);          // keep some
numbers.reduce((sum, n) => sum + n, 0);// fold into one value
items.find((x) => x.id === 42);        // first match
items.some((x) => x.invalid);          // any?
items.every((x) => x.ok);              // all?

Object.entries(user).map(([k, v]) => \`\${k}=\${v}\`);
Object.fromEntries(pairs);` },
            { type: "h", text: "Iterators & generators (when you need lazy)" },
            { type: "code", lang: "javascript", code: `function* range(start, end) {
  for (let i = start; i < end; i++) yield i;
}

for (const n of range(0, 5)) console.log(n);  // 0 1 2 3 4 — produced on demand` },
            { type: "p", text: "Generators are functions that pause at each `yield` and resume on the next call. They're how `for...of`, async iteration, and streaming APIs are built — and how you express infinite sequences without exploding memory." },
            { type: "h", text: "Regular expressions — when to reach for them" },
            { type: "code", lang: "javascript", code: `const slug = "hello-world-123";

/^[a-z0-9-]+$/.test(slug);                      // true — only lowercase, digits, dashes
slug.match(/(\\w+)-(\\w+)-(\\d+)/);              // capture groups
"  trim me  ".replace(/^\\s+|\\s+$/g, "");        // trim with regex` },
            { type: "callout", variant: "tip", text: "Regex is a sharp tool: brilliant for `test`/`replace` on small patterns, terrible for parsing structured data (HTML, JSON). If the pattern's getting hairy, reach for a parser instead." },
            { type: "quiz", question: "What's the difference between `||` and `??`?", options: ["No difference", "`||` falls back on any falsy value (including 0, \"\", false). `??` only falls back on null/undefined", "`??` is older and deprecated", "`??` only works in TypeScript"], answer: 1, explanation: "`limit || 10` would replace a legitimate `0` with `10`. `limit ?? 10` only replaces it when `limit` is null or undefined — usually what you actually want for config defaults." },
          ],
        },
        {
          slug: "javascript-tooling",
          title: "JavaScript Tooling: npm, Bundlers, Lint & Debug",
          summary: "package.json, Vite/esbuild, ESLint + Prettier, and a sharper DevTools loop.",
          minutes: 13,
          level: "Advanced",
          body: [
            { type: "p", text: "Modern JS isn't just the language — it's the ecosystem you build with. Four pieces show up in nearly every project: a package manager, a bundler, a linter/formatter, and a debugger." },
            { type: "h", text: "npm & package.json" },
            { type: "code", lang: "json", code: `{
  "name": "my-app",
  "version": "0.1.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint ."
  },
  "dependencies": { "react": "^19" },
  "devDependencies": { "vite": "^7", "eslint": "^9" }
}` },
            { type: "list", items: [
              "`npm install pkg` adds it to dependencies; `npm install -D pkg` to devDependencies (dev-only).",
              "`scripts` are run with `npm run <name>` — `dev`, `build`, `test`, `lint` are conventional.",
              "`package-lock.json` pins every transitive version. Commit it — that's how reproducible installs work.",
              "Alternatives: pnpm (faster, content-addressed), Bun (npm-compatible plus its own runtime), Yarn.",
            ] },
            { type: "h", text: "Bundlers: Vite (and esbuild under the hood)" },
            { type: "p", text: "A bundler turns your many ESM source files into a few optimized files for the browser. Vite uses esbuild for dev (instant) and Rollup for production builds (smaller). You almost never configure it — it just works." },
            { type: "code", lang: "bash", code: `npm create vite@latest my-app -- --template react-ts
cd my-app && npm install && npm run dev` },
            { type: "h", text: "ESLint + Prettier (lint vs format)" },
            { type: "list", items: [
              "Prettier handles formatting (where do spaces go) — no opinion on bugs, just consistency. Run on save.",
              "ESLint handles code QUALITY — catching unused vars, async without await, accessibility issues. Configure rules, fix on save.",
              "They're complementary; let Prettier do format, let ESLint do logic.",
            ] },
            { type: "h", text: "DevTools-first debugging" },
            { type: "list", items: [
              "Sources tab → click a line number to set a breakpoint. Or drop `debugger;` in code.",
              "Conditional breakpoints: right-click the marker, 'add condition' → `id === 42`. Only stops when true.",
              "`console.table(rows)` for arrays of objects; `console.group()`/`groupEnd()` for tidy logs.",
              "The Performance panel records a flame chart of what your page actually spent time on.",
            ] },
            { type: "callout", variant: "tip", text: "Bake `lint` and `build` into CI on every PR (GitHub Actions, etc.). Bugs caught before review are far cheaper than bugs caught in review." },
            { type: "quiz", question: "What does `package-lock.json` do that `package.json` doesn't?", options: ["It's an older format that's safe to delete", "It pins the EXACT versions of every dependency (and their dependencies) so every install is reproducible", "It lists your scripts", "It's optional metadata for npm.com"], answer: 1, explanation: "`package.json` lists version ranges like `^19.0.0`. `package-lock.json` records the exact resolved version of every package and sub-package — commit it so teammates and CI install the same tree you do." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* TypeScript                                                              */
/* ----------------------------------------------------------------------- */

const typescript: Track = {
  slug: "typescript",
  title: "TypeScript",
  short: "TypeScript",
  tagline: "JavaScript with a type system that catches bugs before you run the code.",
  description:
    "TypeScript adds static types to JavaScript. You get autocomplete, refactoring confidence, and errors at compile time instead of in production. It's the default for serious web projects.",
  emoji: "🧭",
  gradient: "from-blue-500 to-sky-400",
  level: "Beginner → Intermediate",
  hours: 8,
  prerequisites: ["javascript"],
  modules: [
    {
      slug: "fundamentals",
      title: "TypeScript Fundamentals",
      summary: "Why it exists, how to type values, and how to model real data with interfaces and generics.",
      lessons: [
        {
          slug: "why-typescript",
          title: "Why TypeScript?",
          summary: "The problem it solves, how it runs, and what 'compile time' means.",
          minutes: 8,
          body: [
            { type: "p", text: "JavaScript only finds type mistakes when the code runs — often in front of a user. TypeScript checks your code before it runs, in your editor, the moment you type." },
            { type: "code", lang: "ts", code: `function total(price: number, qty: number) {
  return price * qty;
}

total(9.99, 3);       // ✅ 29.97
total("9.99", 3);     // ❌ Error: Argument of type 'string'
                      //    is not assignable to parameter of type 'number'` },
            { type: "h", text: "How it works" },
            { type: "ol", items: [
              "You write .ts files with type annotations.",
              "The TypeScript compiler (tsc) checks the types and reports errors.",
              "It then strips the types out and emits plain .js the browser/Node can run.",
              "Tools like Vite and Next.js do this automatically — you rarely run tsc by hand.",
            ] },
            { type: "callout", variant: "info", text: "TypeScript is a superset of JavaScript: every valid .js file is already valid TypeScript. You can adopt it gradually." },
            { type: "quiz", question: "When does TypeScript catch type errors?", options: ["Only in production", "At compile time, before the code runs", "Never — it's just documentation", "Only when a unit test runs"], answer: 1, explanation: "TypeScript checks types at compile time (and live in your editor), so you fix mistakes before the code ever runs." },
          ],
        },
        {
          slug: "basic-types",
          title: "Basic Types & Inference",
          summary: "Annotating variables and functions — and when to let TypeScript figure it out.",
          minutes: 12,
          body: [
            { type: "p", text: "You add a type after a colon. But TypeScript also infers types, so you only annotate where it can't tell — mainly function parameters." },
            { type: "code", lang: "ts", code: `let title: string = "Hello";   // explicit (often unnecessary)
let count = 0;                 // inferred as number
const tags: string[] = [];     // array of strings
const pair: [number, string] = [1, "one"]; // tuple

// Functions: annotate the parameters, let the return type be inferred
function greet(name: string) {
  return \`Hi, \${name}\`;        // return type inferred as string
}

// Union types — "one of these"
let status: "idle" | "loading" | "done" = "idle";
let id: number | string = 42;` },
            { type: "h", text: "Useful special types" },
            { type: "list", items: [
              "any — turns off checking. Avoid it; it defeats the purpose.",
              "unknown — like any, but you must narrow it before using it. Safe.",
              "void — a function that returns nothing.",
              "null / undefined — enable strict mode so these are tracked properly.",
            ] },
            { type: "code", lang: "ts", code: `// Optional & nullable values
function findUser(id: number): User | undefined {
  return users.find((u) => u.id === id);
}

const user = findUser(1);
console.log(user?.name);       // optional chaining — safe if undefined` },
            { type: "callout", variant: "tip", text: "Rule of thumb: annotate function inputs and exported APIs; let inference handle everything else. Over-annotating is just noise." },
            { type: "quiz", question: "Which type should you reach for instead of `any` when you don't yet know a value's shape?", options: ["object", "void", "unknown", "never"], answer: 2, explanation: "`unknown` is the type-safe counterpart to `any`: you can hold any value, but TypeScript forces you to narrow it before use." },
          ],
        },
        {
          slug: "interfaces-and-types",
          level: "Intermediate",
          title: "Interfaces & Type Aliases",
          summary: "Describing the shape of objects — the bread and butter of typed apps.",
          minutes: 12,
          body: [
            { type: "p", text: "Real apps pass objects around. You describe their shape with an interface or a type alias (they're nearly interchangeable; pick one and be consistent)." },
            { type: "code", lang: "ts", code: `interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "member";
  bio?: string;          // optional
  readonly createdAt: string; // can't be reassigned after creation
}

const ada: User = {
  id: 1,
  name: "Ada Lovelace",
  email: "ada@example.com",
  role: "admin",
  createdAt: "2026-01-01",
};` },
            { type: "h", text: "Composing types" },
            { type: "code", lang: "ts", code: `// Extend an interface
interface Admin extends User {
  permissions: string[];
}

// Type alias with a union of object shapes
type Result =
  | { status: "ok"; data: User[] }
  | { status: "error"; message: string };

function render(result: Result) {
  if (result.status === "ok") {
    console.log(result.data.length);  // TS knows .data exists here
  } else {
    console.log(result.message);      // ...and .message here
  }
}` },
            { type: "callout", variant: "info", text: "That last pattern — a 'discriminated union' — is one of TypeScript's superpowers. The `status` field tells the compiler which branch you're in." },
            { type: "quiz", question: "What does the `?` mean in `bio?: string` inside an interface?", options: ["The property is read-only", "The property can be string or number", "The property is optional", "The property is private"], answer: 2, explanation: "`bio?: string` marks the property optional — an object satisfying the interface may omit it." },
          ],
        },
        {
          slug: "generics",
          level: "Advanced",
          title: "Generics in Practice",
          summary: "Writing reusable, type-safe functions and components — like Array<T> and Promise<T>.",
          minutes: 12,
          body: [
            { type: "p", text: "A generic is a type parameter — a placeholder for a type that the caller fills in. You've already used them: Array<string>, Promise<User>, Map<string, number>." },
            { type: "code", lang: "ts", code: `// Without generics you'd lose the type:
function firstBad(arr: any[]): any { return arr[0]; }

// With a generic, the return type tracks the input:
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const n = first([1, 2, 3]);        // n: number | undefined
const s = first(["a", "b"]);       // s: string | undefined` },
            { type: "h", text: "A real example: a typed fetch wrapper" },
            { type: "code", lang: "ts", code: `async function getJSON<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json() as Promise<T>;
}

interface Post { id: number; title: string; }

const posts = await getJSON<Post[]>("/api/posts");
posts[0].title; // ✅ fully typed` },
            { type: "callout", variant: "tip", text: "Don't reach for generics on day one. When you find yourself writing the same function for strings, then numbers, then objects — that's the moment a generic earns its keep." },
            { type: "quiz", question: "In `function first<T>(arr: T[]): T | undefined`, what is `T`?", options: ["A fixed type that's always a string", "A type parameter the caller fills in", "A built-in TypeScript type", "A variable holding the array"], answer: 1, explanation: "`T` is a generic type parameter — a placeholder for whatever element type the caller's array has, so the return type stays accurate." },
          ],
        },
      ],
    },
    {
      slug: "narrowing-and-setup",
      title: "Narrowing & Project Setup",
      summary: "Make the compiler understand your runtime checks — and configure TS like a pro.",
      level: "Intermediate",
      lessons: [
        {
          slug: "narrowing-and-control-flow",
          title: "Narrowing & Control Flow",
          summary: "typeof/instanceof guards, discriminated unions, type predicates, and never.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "Narrowing is how TypeScript follows your runtime checks. The variable's type starts wide, and each check makes it more specific — so you stop fighting the compiler and start collaborating with it." },
            { type: "h", text: "typeof and instanceof guards" },
            { type: "code", lang: "typescript", code: `function pad(value: string | number) {
  if (typeof value === "number") {
    return " ".repeat(value);          // value is narrowed to number here
  }
  return value.padStart(8);             // value is narrowed to string here
}` },
            { type: "h", text: "Discriminated unions: the workhorse pattern" },
            { type: "code", lang: "typescript", code: `type Shape =
  | { kind: "circle"; r: number }
  | { kind: "square"; side: number }
  | { kind: "rect"; w: number; h: number };

function area(s: Shape) {
  switch (s.kind) {
    case "circle": return Math.PI * s.r ** 2;
    case "square": return s.side ** 2;
    case "rect":   return s.w * s.h;
  }
}` },
            { type: "p", text: "The shared `kind` field is the discriminator. TypeScript reads the switch and narrows `s` to the matching variant inside each case — no casts needed." },
            { type: "h", text: "Type predicates: teach the compiler your check" },
            { type: "code", lang: "typescript", code: `function isUser(x: unknown): x is User {
  return typeof x === "object" && x !== null && "id" in x && "email" in x;
}

const data: unknown = await res.json();
if (isUser(data)) {
  data.email;          // data is narrowed to User here
}` },
            { type: "h", text: "Exhaustiveness with `never`" },
            { type: "code", lang: "typescript", code: `function area(s: Shape) {
  switch (s.kind) {
    case "circle": return Math.PI * s.r ** 2;
    case "square": return s.side ** 2;
    case "rect":   return s.w * s.h;
    default: {
      const _exhaustive: never = s;     // compile error if you add a Shape variant and forget it
      return _exhaustive;
    }
  }
}` },
            { type: "callout", variant: "tip", text: "Exhaustiveness via `never` is the single best safety net for changing data models. Add a new variant to a union, and every switch missing the case becomes a compile error — TypeScript points right at the gaps." },
            { type: "quiz", question: "What's the role of `kind` in a discriminated union like `{ kind: \"circle\"; r: number } | { kind: \"square\"; side: number }`?", options: ["Documentation only", "A literal field whose value lets TypeScript narrow to a specific variant in `switch`/`if`", "Required by JavaScript at runtime", "It's automatically generated"], answer: 1, explanation: "The discriminator is a literal type (`\"circle\"` vs `\"square\"`) that TypeScript reads in your conditionals to determine which variant you're holding, narrowing the rest of the shape automatically." },
          ],
        },
        {
          slug: "project-setup",
          title: "Project Setup: tsconfig, Strict Mode, Aliases & Type-only Imports",
          summary: "Configure TypeScript so the compiler is your friend, not a noisy assistant.",
          minutes: 12,
          level: "Intermediate",
          body: [
            { type: "p", text: "A well-tuned `tsconfig.json` is the difference between TypeScript catching real bugs and TypeScript yelling about every line. A handful of settings carry most of the weight." },
            { type: "h", text: "A solid starting tsconfig" },
            { type: "code", lang: "json", code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src"]
}` },
            { type: "h", text: "Strict mode (and beyond)" },
            { type: "list", items: [
              "`strict: true` is the headline flag — it enables a family including `strictNullChecks`, `noImplicitAny`, `strictFunctionTypes`. Always on.",
              "`noUncheckedIndexedAccess` makes `arr[i]` give you `T | undefined`. Catches a huge class of runtime crashes.",
              "`noFallthroughCasesInSwitch` flags missing `break`s — surprisingly common bugs.",
              "`exactOptionalPropertyTypes` (advanced) makes optional fields stricter — turn on once your codebase is settled.",
            ] },
            { type: "h", text: "Path aliases — `@/components/...`" },
            { type: "code", lang: "typescript", code: `// instead of:
import { Button } from "../../../components/Button";

// with paths in tsconfig and your bundler:
import { Button } from "@/components/Button";` },
            { type: "p", text: "Set both `paths` in `tsconfig.json` (for the type-checker) AND in your bundler config (Vite, Next, etc., for the runtime). They have to agree." },
            { type: "h", text: "Type-only imports" },
            { type: "code", lang: "typescript", code: `// Tells the bundler this import is types only — fully erased at build time
import type { User, Order } from "./models";

// Mixed: the value import stays, types are erased
import { fetchUser, type User } from "./api";` },
            { type: "callout", variant: "info", text: "Type-only imports avoid a class of circular-dependency bugs and make bundlers' tree-shaking more reliable. Many editors auto-add `type` for you — leave it enabled." },
            { type: "quiz", question: "What does `\"strict\": true` actually do?", options: ["Makes TypeScript run faster", "Enables a bundle of strictness flags (strictNullChecks, noImplicitAny, etc.) that together catch the vast majority of TS-relevant bugs", "Forbids using `any`", "Compiles to ES5"], answer: 1, explanation: "It's a meta-flag that turns on the family of strictness options. You can add more on top (like `noUncheckedIndexedAccess`), but `strict: true` is the floor every new project should start at." },
          ],
        },
      ],
    },
    {
      slug: "type-toolbox-and-beyond",
      title: "The Type Toolbox & Beyond",
      summary: "Utility types, mapped/conditional types, and using TypeScript across the stack.",
      level: "Advanced",
      lessons: [
        {
          slug: "type-toolbox",
          title: "The Type Toolbox: Utility, Mapped & Conditional Types",
          summary: "Partial/Pick/Omit/Record, keyof, mapped types, conditional types, template literals.",
          minutes: 16,
          level: "Advanced",
          body: [
            { type: "p", text: "Once you can read the type-system's own DSL, you stop hand-writing types and start computing them from other types. Most real-world TypeScript is a handful of utility patterns repeated." },
            { type: "h", text: "Utility types you'll use weekly" },
            { type: "code", lang: "typescript", code: `type User = { id: string; name: string; email: string; admin: boolean };

type Draft   = Partial<User>;                   // every field optional
type Public  = Omit<User, "email" | "admin">;   // strip fields
type Summary = Pick<User, "id" | "name">;       // keep only some
type ById    = Record<string, User>;            // { [id: string]: User }
type Email   = Required<{ email?: string }>;    // force optional → required` },
            { type: "h", text: "`keyof` and indexed access" },
            { type: "code", lang: "typescript", code: `type UserKey   = keyof User;             // "id" | "name" | "email" | "admin"
type EmailType = User["email"];          // string

function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
get(user, "name");   // typed as string` },
            { type: "h", text: "Mapped types: build a type from another" },
            { type: "code", lang: "typescript", code: `// Make every field readonly
type Frozen<T> = { readonly [K in keyof T]: T[K] };

// Make every field nullable
type Nullable<T> = { [K in keyof T]: T[K] | null };

// Pull only string-valued keys
type StringKeys<T> = { [K in keyof T]: T[K] extends string ? K : never }[keyof T];` },
            { type: "h", text: "Conditional & template literal types" },
            { type: "code", lang: "typescript", code: `// Pull the return type out of a function
type ReturnOf<F> = F extends (...args: any[]) => infer R ? R : never;

// Template literal types — build strings in the type system
type Event = "click" | "hover" | "focus";
type Handler = \`on\${Capitalize<Event>}\`;   // "onClick" | "onHover" | "onFocus"` },
            { type: "callout", variant: "tip", text: "When a type expression starts looking too clever, stop. The compiler will type-check it, but the next person to read it (probably you, in three months) won't. Comment what it produces, or split it." },
            { type: "quiz", question: "What does `Pick<User, \"id\" | \"name\">` produce?", options: ["A function that picks fields at runtime", "A new type containing only the `id` and `name` fields of `User`", "All fields except `id` and `name`", "An error"], answer: 1, explanation: "`Pick<T, K>` builds a type with just the listed keys. `Omit<T, K>` is the inverse — every field except the listed ones. They're the two most-used utility types after `Partial`." },
          ],
        },
        {
          slug: "typescript-everywhere",
          title: "TypeScript Everywhere: React, APIs, Zod & .d.ts",
          summary: "Typing UI props, end-to-end API types, runtime validation, and declaration files.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "TypeScript shines once it spans your whole app — from React props to the JSON your API returns. A few patterns let you push types end-to-end without manually duplicating shapes." },
            { type: "h", text: "TypeScript + React (props & hooks)" },
            { type: "code", lang: "typescript", code: `type Props = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

export function Button({ label, onClick, disabled = false }: Props) {
  const [count, setCount] = useState<number>(0);   // explicit when not obvious
  return <button onClick={onClick} disabled={disabled}>{label} ({count})</button>;
}` },
            { type: "h", text: "Typing API responses end-to-end" },
            { type: "code", lang: "typescript", code: `// Share types between server and client by exporting from one place
export type Post = { id: string; title: string; body: string };

// Server: returns Post[]
export async function getPosts(): Promise<Post[]> { /* ... */ }

// Client: gets Post[] back, fully typed
async function loadPosts(): Promise<Post[]> {
  const res = await fetch("/api/posts");
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();                  // trusted — but see Zod below
}` },
            { type: "h", text: "Zod: runtime validation for the boundary" },
            { type: "code", lang: "typescript", code: `import { z } from "zod";

const Post = z.object({
  id: z.string(),
  title: z.string().min(1),
  body: z.string(),
});

type Post = z.infer<typeof Post>;     // type derived from the schema

const data = Post.parse(await res.json());   // throws if shape is wrong` },
            { type: "p", text: "TypeScript checks at compile time and trusts whatever's at runtime. Zod (or Valibot, Yup, etc.) checks at runtime and derives the TS type for free — perfect for API boundaries, form data, and config files where the data could be anything." },
            { type: "h", text: "Declaration files (.d.ts)" },
            { type: "p", text: "A `.d.ts` describes types for code that doesn't have its own — usually plain JS libraries or globals. You rarely write them; you install `@types/<package>` from DefinitelyTyped, which provides them for thousands of npm packages." },
            { type: "code", lang: "typescript", code: `// global.d.ts — declare a global your app expects
declare global {
  interface Window { plausible?: (event: string) => void; }
}
export {};` },
            { type: "callout", variant: "tip", text: "Two-layer strategy at the edges of your app: Zod validates incoming data at runtime, TypeScript propagates the inferred types through the rest of your code. Inside the app, plain TS is enough." },
            { type: "quiz", question: "Why use Zod on top of TypeScript at API boundaries?", options: ["Zod replaces TypeScript", "TS only checks types at compile time; Zod actually validates the JSON the server sends back at runtime, then gives TypeScript the same shape", "Zod compiles faster", "It's required by React"], answer: 1, explanation: "TypeScript's guarantees stop at runtime — at the network/file/form boundary, the data could be anything. Zod parses it against a schema and either throws or hands you typed data. Best of both worlds." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* React                                                                   */
/* ----------------------------------------------------------------------- */

const react: Track = {
  slug: "react",
  title: "React",
  short: "React",
  tagline: "Build interactive UIs out of small, reusable components.",
  description:
    "React is the most popular way to build web interfaces. Learn components, props, state, and effects — the core mental model behind Next.js, React Native, and most modern frontends.",
  emoji: "⚛️",
  gradient: "from-cyan-500 to-teal-400",
  level: "Beginner → Intermediate",
  hours: 16,
  prerequisites: ["html-css", "javascript"],
  modules: [
    {
      slug: "crash-course",
      title: "React Crash Course",
      summary: "Components, props, state, events, and effects — enough to build a real app.",
      lessons: [
        {
          slug: "thinking-in-components",
          title: "Thinking in Components",
          summary: "JSX, what a component is, and how the UI is a function of data.",
          minutes: 12,
          body: [
            { type: "p", text: "A React component is a function that returns markup (JSX). You build a UI by composing small components into bigger ones, like Lego bricks." },
            { type: "code", lang: "jsx", code: `function Avatar() {
  return <img className="avatar" src="/ada.jpg" alt="Ada" />;
}

function Card() {
  return (
    <div className="card">
      <Avatar />
      <h2>Ada Lovelace</h2>
      <p>First programmer</p>
    </div>
  );
}

function App() {
  return (
    <main>
      <Card />
      <Card />
    </main>
  );
}` },
            { type: "h", text: "JSX rules" },
            { type: "list", items: [
              "Return a single root element (or wrap siblings in <>...</>, a Fragment).",
              "Use className instead of class, and camelCase for most attributes (onClick, htmlFor).",
              "Embed JavaScript with curly braces: <h1>{title}</h1>, src={user.avatar}.",
              "Components must start with a Capital Letter — that's how React tells them from HTML tags.",
            ] },
            { type: "code", lang: "jsx", code: `function Greeting() {
  const name = "world";
  const now = new Date().toLocaleTimeString();
  return <p>Hello, {name}! It is {now}.</p>;
}` },
            { type: "callout", variant: "info", text: "Mental model: UI = f(state). When data changes, React re-runs your component functions and efficiently updates the DOM to match the new output." },
            { type: "quiz", question: "Why must React component names start with a capital letter?", options: ["It's just a style convention with no effect", "So React distinguishes components from built-in HTML tags", "Lowercase names cause syntax errors in JavaScript", "To make them importable"], answer: 1, explanation: "JSX treats lowercase names as DOM tags (<div>) and capitalized names as components (<Card>). Capitalization is how React tells them apart." },
          ],
        },
        {
          slug: "props-and-state",
          title: "Props & State",
          summary: "Passing data down with props, and remembering data over time with useState.",
          minutes: 15,
          body: [
            { type: "p", text: "Props are inputs to a component — passed in by its parent, read-only. State is data a component owns and can change over time. Changing state triggers a re-render." },
            { type: "h", text: "Props: data flows down" },
            { type: "code", lang: "jsx", code: `function UserCard({ name, role, online }) {
  return (
    <div className="card">
      <h2>{name}</h2>
      <p>{role}</p>
      {online && <span className="badge">● online</span>}
    </div>
  );
}

function App() {
  return (
    <>
      <UserCard name="Ada" role="Engineer" online={true} />
      <UserCard name="Grace" role="Admiral" online={false} />
    </>
  );
}` },
            { type: "h", text: "State: data that changes" },
            { type: "code", lang: "jsx", code: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0); // [current value, setter]

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}` },
            { type: "callout", variant: "warn", text: "Never modify state directly (count++ or pushing into a state array). Always call the setter with a new value: setItems([...items, newItem]). React only re-renders when it sees a new reference." },
            { type: "h", text: "Lifting state up" },
            { type: "p", text: "When two components need the same data, move that state to their closest common parent and pass it down as props. Data flows down; events flow up via callback props." },
            { type: "quiz", question: "What happens when you call a state setter like setCount(5)?", options: ["Nothing until you refresh the page", "React schedules a re-render of the component with the new value", "It permanently saves the value to disk", "It mutates the original useState call"], answer: 1, explanation: "Calling the setter updates the state and tells React to re-render that component (and its children) with the new value." },
          ],
        },
        {
          slug: "events-and-forms",
          level: "Intermediate",
          title: "Handling Events & Forms",
          summary: "Event handlers, controlled inputs, and rendering lists with keys.",
          minutes: 15,
          body: [
            { type: "p", text: "You handle events by passing functions to props like onClick, onChange, and onSubmit. For form inputs, React favors 'controlled components' — the input's value comes from state." },
            { type: "code", lang: "jsx", code: `import { useState } from "react";

function AddTodo({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(event) {
    event.preventDefault();          // stop the page reload
    if (!text.trim()) return;
    onAdd(text.trim());              // tell the parent
    setText("");                     // clear the input
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs doing?"
      />
      <button type="submit">Add</button>
    </form>
  );
}` },
            { type: "h", text: "Rendering lists" },
            { type: "code", lang: "jsx", code: `function TodoList({ todos }) {
  if (todos.length === 0) return <p>Nothing to do 🎉</p>;
  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}` },
            { type: "callout", variant: "warn", text: "Every item in a .map() needs a stable, unique key prop (an id, not the array index when the list can reorder). Keys let React track which item is which between renders." },
            { type: "quiz", question: "What does event.preventDefault() do in a form's onSubmit handler?", options: ["Submits the form to the server", "Stops the browser's default full-page reload", "Clears all the inputs", "Validates the form"], answer: 1, explanation: "Calling preventDefault() stops the browser's default form submission (a full page navigation) so you can handle the data in JavaScript instead." },
          ],
        },
        {
          slug: "effects-and-data-fetching",
          level: "Advanced",
          title: "Effects & Data Fetching",
          summary: "useEffect for syncing with the outside world — and why you often shouldn't.",
          minutes: 16,
          body: [
            { type: "p", text: "Most of what a component does is render UI from props and state. Sometimes it must talk to the outside world — fetch data, set up a subscription, use a browser API. That's what useEffect is for." },
            { type: "code", lang: "jsx", code: `import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | done | error

  useEffect(() => {
    let cancelled = false;
    fetch("/api/users")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) { setUsers(data); setStatus("done"); }
      })
      .catch(() => { if (!cancelled) setStatus("error"); });
    return () => { cancelled = true; }; // cleanup if the component unmounts
  }, []); // [] = run once after the first render

  if (status === "loading") return <p>Loading…</p>;
  if (status === "error") return <p>Something went wrong.</p>;
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}` },
            { type: "h", text: "The dependency array" },
            { type: "list", items: [
              "[] — run the effect once, after the first render.",
              "[userId] — re-run whenever userId changes.",
              "(omitted) — run after every render (rarely what you want).",
              "Return a function to clean up (cancel timers, remove listeners, ignore stale responses).",
            ] },
            { type: "callout", variant: "tip", text: "You need useEffect less than you think. Don't use it to transform data for rendering (just compute it during render) or to respond to a user event (do that in the event handler). Reach for it only to synchronize with something outside React." },
            { type: "callout", variant: "info", text: "In real apps, a data-fetching library (TanStack Query, SWR) or a framework like Next.js handles loading/error/caching for you — but it's built on exactly these ideas." },
            { type: "quiz", question: "What does an empty dependency array `[]` mean in useEffect(fn, [])?", options: ["Run the effect after every render", "Never run the effect", "Run the effect once, after the first render", "Run the effect only on unmount"], answer: 2, explanation: "An empty array means the effect has no dependencies, so React runs it a single time after the component first mounts (and runs the cleanup on unmount)." },
          ],
        },
      ],
    },
    {
      slug: "stateful-reusable-react",
      title: "Stateful, Reusable React",
      summary: "State beyond useState, reusing logic with custom hooks, routing and data fetching.",
      level: "Intermediate",
      lessons: [
        {
          slug: "state-management",
          title: "State Management: useReducer, Context & Beyond",
          summary: "When useState is enough, when to reach for useReducer, Context, or a real store.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "Most React apps start with `useState` and never need anything else. The interesting question is when to graduate — and which tool to pick. There's a clear ladder." },
            { type: "h", text: "useReducer: state with explicit actions" },
            { type: "code", lang: "typescript", code: `type Action = { type: "add"; text: string } | { type: "toggle"; id: string } | { type: "clear" };

function todos(state: Todo[], a: Action): Todo[] {
  switch (a.type) {
    case "add":    return [...state, { id: crypto.randomUUID(), text: a.text, done: false }];
    case "toggle": return state.map((t) => t.id === a.id ? { ...t, done: !t.done } : t);
    case "clear":  return state.filter((t) => !t.done);
  }
}

const [items, dispatch] = useReducer(todos, []);
dispatch({ type: "add", text: "Buy milk" });` },
            { type: "p", text: "`useReducer` shines when next-state depends on more than 'set this field', when several pieces update together, or when the same state is updated from many places. The action names also double as a log of what your UI can do." },
            { type: "h", text: "Context: shared state without prop drilling" },
            { type: "code", lang: "typescript", code: `const ThemeContext = createContext<"light" | "dark">("light");

export function App() {
  return (
    <ThemeContext.Provider value="dark">
      <Page />
    </ThemeContext.Provider>
  );
}

function Page() {
  const theme = useContext(ThemeContext);   // any depth, no prop drilling
}` },
            { type: "callout", variant: "warn", text: "Context re-renders every consumer when its value changes. Don't put rapidly-changing app state in one giant context — split contexts by what changes together, or reach for a store (Zustand, Redux Toolkit) for app-wide state that lots of components subscribe to." },
            { type: "h", text: "Derived state: don't store what you can compute" },
            { type: "code", lang: "typescript", code: `// ❌ stored — easy to forget to update
const [items, setItems] = useState<Item[]>([]);
const [count, setCount] = useState(0);          // duplicated truth

// ✅ derived — computed from items, always in sync
const [items, setItems] = useState<Item[]>([]);
const count = items.length;                      // recomputed each render` },
            { type: "h", text: "Picking the right tool" },
            { type: "list", items: [
              "`useState` — local UI state (open/closed, form field, hover).",
              "`useReducer` — local state with several actions, or interrelated fields.",
              "Context — config that the whole tree reads (theme, current user, locale). Splits well by topic.",
              "Zustand / Jotai / Redux Toolkit — app-wide state with many subscribers, dev tools, time-travel debugging.",
              "Server state — DON'T store in React; use TanStack Query / SWR (next lessons).",
            ] },
            { type: "quiz", question: "You've got a list of todos and want to show 'X done of Y total'. Should X and Y be in `useState`?", options: ["Yes — they're numbers, useState is for state", "No — they're derived from the list, so just compute them in render", "Yes, and update them on every change with useEffect", "Yes, but only if memoized"], answer: 1, explanation: "If a value can be computed from existing state, computing it in render is simpler and never gets out of sync. Store the list; derive the counts." },
          ],
        },
        {
          slug: "reusing-logic",
          title: "Reusing Logic: Custom Hooks, Refs & Portals",
          summary: "Pull behaviour out of components into hooks, use refs for DOM/timers, and portals for overlays.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "When two components do similar stateful work, the duplication isn't 'extract a component' — the right move is to extract a hook." },
            { type: "h", text: "Custom hooks: just functions that start with `use`" },
            { type: "code", lang: "typescript", code: `function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : initial;
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue] as const;
}

// in a component:
const [theme, setTheme] = useLocalStorage<"light" | "dark">("theme", "light");` },
            { type: "p", text: "Hooks compose like LEGO. A `useFetch` uses `useState` + `useEffect`. A `useDebounce` uses `useEffect` + `setTimeout`. Each new hook hides a pattern behind a clear name." },
            { type: "h", text: "Composition patterns: children > magic" },
            { type: "list", items: [
              "Pass JSX as `children` for layout shells: `<Card>...</Card>`.",
              "Pass a render function for variable internals: `<List items={users} renderItem={(u) => <UserRow u={u} />} />`.",
              "Compound components (Tabs.List, Tabs.Item) when several parts share invisible state — they communicate via context, the user just composes them.",
            ] },
            { type: "h", text: "Refs: when you DO need the DOM (or a mutable box)" },
            { type: "code", lang: "typescript", code: `function AutoFocusInput() {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return <input ref={ref} />;
}

// useRef also works as a 'mutable box' that doesn't trigger renders:
const timerRef = useRef<number | undefined>(undefined);
timerRef.current = setTimeout(...);` },
            { type: "h", text: "Portals: render outside your component tree" },
            { type: "p", text: "A modal logically belongs inside a card component, but visually it should escape `overflow: hidden` and z-index battles. `createPortal` renders the JSX in a separate DOM node while keeping it inside React's tree for state/context." },
            { type: "code", lang: "typescript", code: `import { createPortal } from "react-dom";

function Modal({ children }: { children: React.ReactNode }) {
  return createPortal(
    <div className="fixed inset-0 grid place-items-center bg-black/50">{children}</div>,
    document.body
  );
}` },
            { type: "callout", variant: "tip", text: "Rule of thumb: if a component is getting big, look for a `use*` hook hiding inside it. Extracting state + effects into a hook makes the component itself a thin presentation layer." },
            { type: "quiz", question: "Why must custom hooks start with `use`?", options: ["It's just a style preference", "React's linter and runtime treat any function starting with `use` as a hook and enforce the rules of hooks on it — call order, no conditional calls", "Without it, the function won't run", "It's required by JSX"], answer: 1, explanation: "The `use*` naming is how the ESLint plugin (and React's runtime checks) tell hooks apart from regular helper functions, so it can enforce that they're called unconditionally at the top of a component or another hook." },
          ],
        },
        {
          slug: "routing-and-data",
          title: "Routing & Data: Router, TanStack Query, Forms, Suspense",
          summary: "Pages, URL state, server data caching, robust forms, and graceful loading/errors.",
          minutes: 15,
          level: "Intermediate",
          body: [
            { type: "p", text: "Two things make a React app feel real: URL-aware navigation and a sane way to load server data. Two more — forms and Suspense — make it pleasant to use." },
            { type: "h", text: "Routing with React Router" },
            { type: "code", lang: "typescript", code: `import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts/:id" element={<Post />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

function Post() { const { id } = useParams(); /* ... */ }` },
            { type: "p", text: "Each `<Route>` matches a URL pattern and renders an element. Use `<Link>` instead of `<a>` for client-side navigation. (Frameworks like Next.js have their own file-system routing — same idea, different mechanics.)" },
            { type: "h", text: "Server data with TanStack Query" },
            { type: "code", lang: "typescript", code: `import { useQuery } from "@tanstack/react-query";

function Posts() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["posts"],
    queryFn: () => fetch("/api/posts").then((r) => r.json()),
  });

  if (isLoading) return <Skeleton />;
  if (error)     return <ErrorState />;
  return <PostList items={data} />;
}` },
            { type: "p", text: "TanStack Query (or SWR) handles caching, deduping, background refetching, retries, and pagination — the boring infrastructure around `fetch`. As a rule: don't store server data in `useState`; let a query library own it." },
            { type: "h", text: "Forms with react-hook-form" },
            { type: "code", lang: "typescript", code: `const { register, handleSubmit, formState: { errors } } = useForm<{ email: string }>();

<form onSubmit={handleSubmit((data) => save(data))}>
  <input {...register("email", { required: true, pattern: /^\\S+@\\S+$/ })} />
  {errors.email && <p>Email is invalid</p>}
  <button>Save</button>
</form>` },
            { type: "p", text: "Hand-rolling controlled inputs is fine for one field; for any real form, react-hook-form gives you validation, error states, and almost no re-renders." },
            { type: "h", text: "Suspense & error boundaries" },
            { type: "code", lang: "typescript", code: `<ErrorBoundary fallback={<ErrorState />}>
  <Suspense fallback={<Spinner />}>
    <Posts />
  </Suspense>
</ErrorBoundary>` },
            { type: "callout", variant: "info", text: "Suspense is for loading; error boundaries are for crashes. Together they let you declare 'wrap this subtree — if it's loading, show this; if it throws, show that' once, instead of sprinkling `isLoading`/`error` checks in every component." },
            { type: "quiz", question: "Why is server data (e.g. a list fetched from /api/posts) better off NOT in useState?", options: ["useState can't hold arrays", "Server data needs caching, deduping, refetching, retries — useState gives you none of that. A query library (TanStack Query/SWR) does", "useState is slower for arrays", "Server data must live in Redux"], answer: 1, explanation: "Server data has different lifecycles than UI state — it goes stale, needs revalidation, must be cached across components. Letting a query library own it removes a ton of fiddly logic from your components." },
          ],
        },
      ],
    },
    {
      slug: "production-react",
      title: "Production React",
      summary: "Performance, code splitting, testing, and where React is going (Server Components).",
      level: "Advanced",
      lessons: [
        {
          slug: "production-react",
          title: "Production React: Perf, Code Splitting, Testing & Server Components",
          summary: "memo/useMemo/useCallback, lazy(), Testing Library, Next.js App Router & RSC.",
          minutes: 16,
          level: "Advanced",
          body: [
            { type: "p", text: "Shipping React isn't just 'does it render'. Four concerns tend to come up: re-render performance, bundle size, tests, and where the framework is heading." },
            { type: "h", text: "Performance: memo, useMemo, useCallback" },
            { type: "code", lang: "typescript", code: `// Skip a re-render when props are shallow-equal to last time
const Row = memo(function Row({ item }: { item: Item }) {
  return <li>{item.name}</li>;
});

// Memoize an expensive computation between renders
const sorted = useMemo(() => bigSort(items), [items]);

// Memoize a function so child memo'd components don't see a "new" prop
const onSelect = useCallback((id: string) => setSelected(id), []);` },
            { type: "callout", variant: "warn", text: "Don't sprinkle memo/useMemo/useCallback by default — they have their own cost and can hide bugs. Measure first with the React Profiler, optimize the actual culprit. (React Compiler, in the next major, automates much of this.)" },
            { type: "h", text: "Code splitting with lazy()" },
            { type: "code", lang: "typescript", code: `const Settings = lazy(() => import("./Settings"));

<Suspense fallback={<Spinner />}>
  <Settings />        {/* downloaded only when this route renders */}
</Suspense>` },
            { type: "p", text: "Bundles balloon. `lazy()` (and your router's route-level code splitting) keeps the initial download small — users get to interactive faster, and rarely-used screens load on demand." },
            { type: "h", text: "Testing with React Testing Library" },
            { type: "code", lang: "typescript", code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

it("toggles when clicked", async () => {
  render(<Toggle />);
  await userEvent.click(screen.getByRole("button", { name: /off/i }));
  expect(screen.getByRole("button", { name: /on/i })).toBeInTheDocument();
});` },
            { type: "p", text: "Test what the user sees and does — query by role/label/text, interact with `userEvent`. Tests that don't poke implementation survive refactors and catch real breakage." },
            { type: "h", text: "Where React's heading: Server Components" },
            { type: "list", items: [
              "RSC let components run on the server, fetch data inline, and ship zero JS to the client.",
              "Client interactivity is opted-in with a `\"use client\"` directive at the top of a file.",
              "Most clearly used today via Next.js App Router; it's the default model going forward.",
              "Practical effect: less client-side data fetching, smaller bundles, server-rendered HTML by default.",
            ] },
            { type: "callout", variant: "tip", text: "Performance order of operations: 1) measure (Profiler / Lighthouse), 2) split bundles by route, 3) virtualize long lists, 4) memo the actually-hot components. Skipping straight to memo() everywhere usually wastes time." },
            { type: "quiz", question: "What's the main appeal of React Server Components?", options: ["They're faster JavaScript", "They run on the server, can fetch data inline, and send zero JS for non-interactive parts of the UI — smaller bundles + simpler data flow", "They replace Server-Side Rendering", "They're required in React 19"], answer: 1, explanation: "Server Components let you put data-fetching directly where it's used and only ship JavaScript for the truly interactive pieces. The non-interactive parts are rendered to HTML on the server, full stop." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* Node.js & Express                                                       */
/* ----------------------------------------------------------------------- */

const nodejs: Track = {
  slug: "nodejs",
  title: "Node.js & Express",
  short: "Node.js",
  tagline: "Run JavaScript on the server and build APIs.",
  description:
    "Node.js lets you use JavaScript outside the browser — on servers, CLIs, and tooling. Learn the runtime, build an HTTP server, then create a REST API with Express, the most popular Node framework.",
  emoji: "🟢",
  gradient: "from-green-600 to-emerald-500",
  level: "Beginner → Intermediate",
  hours: 14,
  prerequisites: ["javascript"],
  modules: [
    {
      slug: "backend-with-node",
      title: "Backend with Node.js",
      summary: "From the runtime and modules to a working JSON API with Express middleware.",
      lessons: [
        {
          slug: "what-is-nodejs",
          title: "What is Node.js?",
          summary: "The runtime, npm, modules, and how server code differs from browser code.",
          minutes: 10,
          body: [
            { type: "p", text: "Node.js is a runtime that executes JavaScript on your machine or a server, outside any browser. It gives JS access to the file system, the network, environment variables — things browser JS can't touch." },
            { type: "h", text: "Your first Node program" },
            { type: "code", lang: "js", code: `// hello.js
const os = require("node:os");          // built-in module
console.log("Hello from Node!");
console.log("Running on", os.platform());

// run it:
//   node hello.js` },
            { type: "h", text: "npm & package.json" },
            { type: "code", lang: "bash", code: `npm init -y           # create package.json
npm install express   # add a dependency
npm install --save-dev nodemon  # dev-only dependency
npm run dev           # run a script defined in package.json` },
            { type: "h", text: "Modules: CommonJS vs ES Modules" },
            { type: "code", lang: "js", code: `// CommonJS (classic Node)
const fs = require("node:fs");
module.exports = { greet };

// ES Modules (add "type": "module" to package.json)
import fs from "node:fs";
export function greet() {}` },
            { type: "callout", variant: "info", text: "Browser JS manipulates a page (DOM, window). Node JS has no DOM — instead it has modules for files, HTTP, crypto, processes, etc. Same language, different toolbox." },
            { type: "quiz", question: "Which of these can Node.js do that browser JavaScript cannot?", options: ["Use variables and functions", "Read and write files on disk", "Run a for loop", "Use JSON"], answer: 1, explanation: "Node has access to the file system, network sockets, and OS — capabilities the browser sandbox deliberately withholds from page scripts." },
          ],
        },
        {
          slug: "http-server",
          level: "Intermediate",
          title: "Building an HTTP Server",
          summary: "Handle requests and send responses using Node's built-in http module.",
          minutes: 12,
          body: [
            { type: "p", text: "Before frameworks, here's the raw version. Node's http module can listen on a port and run a function for every incoming request." },
            { type: "code", lang: "js", code: `// server.js
const http = require("node:http");

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Home</h1>");
  } else if (req.url === "/api/time") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ now: new Date().toISOString() }));
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
  }
});

server.listen(3000, () => console.log("http://localhost:3000"));` },
            { type: "h", text: "What every response needs" },
            { type: "list", items: [
              "A status code — 200 OK, 201 Created, 404 Not Found, 500 Server Error.",
              "Headers — especially Content-Type so the client knows how to parse the body.",
              "A body — HTML, JSON, plain text, an image, etc. (or nothing).",
            ] },
            { type: "callout", variant: "warn", text: "Doing routing with a giant if/else gets unmanageable fast — parsing URLs, query strings, request bodies, methods. That's exactly the gap Express fills." },
            { type: "quiz", question: "Why set the Content-Type header on a response?", options: ["It's required or Node throws an error", "So the client knows how to interpret the body (HTML, JSON, image…)", "It makes the response faster", "It encrypts the response"], answer: 1, explanation: "Content-Type tells the receiving client how to parse the body — e.g. application/json so a browser or fetch() call treats it as JSON." },
          ],
        },
        {
          slug: "express-rest-api",
          level: "Intermediate",
          title: "REST APIs with Express",
          summary: "Routes, route params, request bodies, and JSON responses the easy way.",
          minutes: 16,
          body: [
            { type: "p", text: "Express is a thin layer over Node's http module that makes routing and request handling pleasant. A REST API exposes resources (like 'todos') over HTTP verbs: GET to read, POST to create, PUT/PATCH to update, DELETE to remove." },
            { type: "code", lang: "js", code: `// app.js
const express = require("express");
const app = express();
app.use(express.json()); // parse JSON request bodies into req.body

let todos = [{ id: 1, text: "Learn Express", done: false }];
let nextId = 2;

// GET /todos  -> list all
app.get("/todos", (req, res) => {
  res.json(todos);
});

// GET /todos/:id  -> one item
app.get("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Not found" });
  res.json(todo);
});

// POST /todos  -> create
app.post("/todos", (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: "text is required" });
  const todo = { id: nextId++, text, done: false };
  todos.push(todo);
  res.status(201).json(todo);
});

// DELETE /todos/:id  -> remove
app.delete("/todos/:id", (req, res) => {
  todos = todos.filter((t) => t.id !== Number(req.params.id));
  res.status(204).end();
});

app.listen(3000, () => console.log("API on http://localhost:3000"));` },
            { type: "h", text: "Try it" },
            { type: "code", lang: "bash", code: `curl http://localhost:3000/todos
curl -X POST http://localhost:3000/todos \\
  -H "Content-Type: application/json" \\
  -d '{"text":"Ship the API"}'` },
            { type: "callout", variant: "info", text: "This API stores data in a plain array, so it resets on restart. The next step is persisting it in a database — see the SQL & Databases track." },
            { type: "quiz", question: "In Express, where does the parsed JSON body of a POST request end up?", options: ["req.query", "req.params", "req.body (after app.use(express.json()))", "res.json"], answer: 2, explanation: "The express.json() middleware parses the JSON body and puts it on req.body. req.params holds route params (:id); req.query holds the ?key=value string." },
          ],
        },
        {
          slug: "middleware-and-env",
          level: "Advanced",
          title: "Middleware & Environment Config",
          summary: "The middleware pattern, error handling, and keeping secrets out of code.",
          minutes: 13,
          body: [
            { type: "p", text: "Middleware is a function that runs in the request pipeline — it gets (req, res, next) and either responds or calls next() to pass control along. Logging, auth, parsing, and error handling are all middleware." },
            { type: "code", lang: "js", code: `// A simple logger middleware
app.use((req, res, next) => {
  console.log(\`\${new Date().toISOString()} \${req.method} \${req.url}\`);
  next(); // pass to the next handler
});

// An auth guard for a group of routes
function requireAuth(req, res, next) {
  const token = req.headers.authorization;
  if (token !== "Bearer secret123") {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}
app.get("/admin", requireAuth, (req, res) => res.json({ ok: true }));

// Error-handling middleware — note the 4 args
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Internal Server Error" });
});` },
            { type: "h", text: "Environment variables" },
            { type: "code", lang: "bash", code: `# .env  (never commit this file — add it to .gitignore)
PORT=3000
DATABASE_URL=postgres://localhost/myapp
JWT_SECRET=super-secret-value` },
            { type: "code", lang: "js", code: `require("dotenv").config();          // load .env in development

const port = process.env.PORT || 3000;
const dbUrl = process.env.DATABASE_URL;
app.listen(port);` },
            { type: "callout", variant: "warn", text: "Never hardcode passwords, API keys, or tokens in your source. Read them from process.env, keep .env out of git, and set real values in your hosting provider's dashboard." },
            { type: "quiz", question: "What does calling next() do inside a middleware function?", options: ["Sends the response immediately", "Skips the rest of the app", "Passes control to the next middleware/route handler", "Restarts the server"], answer: 2, explanation: "next() hands the request to the next function in the pipeline. Calling next(err) instead jumps to the error-handling middleware." },
          ],
        },
      ],
    },
    {
      slug: "data-and-auth",
      title: "Data & Auth in Node",
      summary: "Persist data with a real database and keep your API safe.",
      level: "Intermediate",
      lessons: [
        {
          slug: "persisting-data",
          title: "Persisting Data: Postgres, ORMs & Migrations",
          summary: "Connecting to a real database, picking an ORM, and managing schema changes.",
          minutes: 15,
          level: "Intermediate",
          body: [
            { type: "p", text: "Real apps need a database. Two big choices today: PostgreSQL (relational, the safe default) and MongoDB (document store, fits some apps). The shape of your data drives which fits — relational data with relationships → Postgres almost every time." },
            { type: "h", text: "A bare connection" },
            { type: "code", lang: "javascript", code: `import { Pool } from "pg";

// One pool per process — reuses connections instead of opening a new one per query
export const db = new Pool({ connectionString: process.env.DATABASE_URL });

const { rows } = await db.query("SELECT * FROM users WHERE id = $1", [id]);` },
            { type: "callout", variant: "warn", text: "Never concatenate user input into SQL. ALWAYS pass values as parameters (`$1`, `?` etc.) so the driver escapes them — otherwise you're one stray quote away from SQL injection." },
            { type: "h", text: "ORMs: Prisma, Drizzle" },
            { type: "code", lang: "typescript", code: `// schema.prisma
model User {
  id    String  @id @default(cuid())
  email String  @unique
  posts Post[]
}

// query in TypeScript
const user = await prisma.user.findUnique({
  where: { email },
  include: { posts: true },
});` },
            { type: "list", items: [
              "Prisma — schema-first, generates a fully-typed client. Great DX, slightly heavier runtime.",
              "Drizzle — SQL-first, minimal abstraction, type-safe queries that look like SQL.",
              "Or stay raw: `pg` / `mysql2` directly. Fine for small apps; you trade types for control.",
            ] },
            { type: "h", text: "Migrations: schema changes you can roll forward (and back)" },
            { type: "code", lang: "bash", code: `# Prisma example
npx prisma migrate dev --name add_posts_table   # creates the SQL + applies it locally
npx prisma migrate deploy                       # runs pending migrations in production` },
            { type: "p", text: "A migration is a versioned step that changes the database (add a column, rename a table). Committed to git, applied in order. Never edit the database directly in production — always via a migration that runs through your deploy." },
            { type: "h", text: "Connection pooling" },
            { type: "p", text: "Each query needs a connection. Opening one per request is slow; pooling keeps a small set of open connections and hands them out. Hosted Postgres usually has a connection cap (Neon, Supabase pool externally). For serverless functions, use a connection-pooling URL (PgBouncer, Neon's pooler) — otherwise you'll exhaust connections fast." },
            { type: "quiz", question: "Why pass values as `$1` parameters instead of templating them into the SQL string?", options: ["It's faster", "It prevents SQL injection — the driver safely escapes the value instead of treating it as SQL", "Postgres requires it for SELECT", "It's just a style preference"], answer: 1, explanation: "String-concatenated SQL with user input is the textbook SQL injection vector. Parameters force the driver to treat the value as data, never code — eliminating the entire class of attack." },
          ],
        },
        {
          slug: "auth-and-security",
          title: "Auth & Security: Hashing, Tokens, CORS, Validation",
          summary: "bcrypt, sessions vs JWT, CORS/helmet/rate limiting, and validating inputs with Zod.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "An API is a public attack surface. Five practical defenses cover the bulk of risk: hash passwords, manage sessions, lock down origins, slow down brute-force, and refuse malformed input." },
            { type: "h", text: "Password hashing — never store plaintext" },
            { type: "code", lang: "javascript", code: `import bcrypt from "bcrypt";

const hash = await bcrypt.hash(plain, 12);            // signup: store this
const ok   = await bcrypt.compare(submitted, hash);   // login: verify` },
            { type: "h", text: "Sessions vs JWT (cookies in both)" },
            { type: "list", items: [
              "Sessions: random session id in a cookie, look up user in a store on each request. Easy to revoke.",
              "JWT: signed token (often in a cookie too) carrying claims (user id, roles, exp). No DB lookup, but harder to revoke before expiry.",
              "Cookie flags that matter: `HttpOnly` (JS can't read it → XSS-resistant), `Secure` (HTTPS only), `SameSite=Lax` (CSRF defense).",
            ] },
            { type: "h", text: "CORS, helmet, rate limiting" },
            { type: "code", lang: "javascript", code: `import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

const app = express();
app.use(helmet());                            // sane security headers
app.use(cors({ origin: "https://app.example.com", credentials: true }));
app.use(rateLimit({ windowMs: 60_000, max: 100 }));   // 100 req/min/IP` },
            { type: "h", text: "Input validation at the boundary (Zod)" },
            { type: "code", lang: "javascript", code: `import { z } from "zod";

const Signup = z.object({
  email:    z.string().email(),
  password: z.string().min(8),
});

app.post("/signup", async (req, res) => {
  const data = Signup.safeParse(req.body);
  if (!data.success) return res.status(422).json(data.error.flatten());
  // ...data.data is fully typed here
});` },
            { type: "callout", variant: "tip", text: "Validate everything that comes in from the outside (body, query, params, headers) and reject early with 400/422. Inside your app, you can then trust the data and let TypeScript do the rest." },
            { type: "quiz", question: "Why set `HttpOnly` on auth cookies?", options: ["So JavaScript on the page can read them faster", "So JavaScript CAN'T read them — protecting the token from being stolen by an XSS bug", "So they expire faster", "It's required by HTTPS"], answer: 1, explanation: "HttpOnly tells the browser to send the cookie on requests but hide it from `document.cookie`. A successful XSS still can't extract the token — a huge mitigation for the worst auth-leak class of bug." },
          ],
        },
      ],
    },
    {
      slug: "robust-production-backends",
      title: "Robust, Production Backends",
      summary: "Reliable error handling, scaling APIs, real-time features, and actually shipping.",
      level: "Advanced",
      lessons: [
        {
          slug: "robust-apis",
          title: "Robust APIs: Errors, Pagination, Uploads, Real-Time",
          summary: "Async error handling, large lists, file uploads, and WebSockets in Node.",
          minutes: 15,
          level: "Advanced",
          body: [
            { type: "p", text: "Past 'hello world,' four concerns separate toy APIs from production ones: error handling that doesn't crash the process, pagination that scales, file uploads that don't load everything into RAM, and real-time when polling won't do." },
            { type: "h", text: "Async error handling in Express" },
            { type: "code", lang: "javascript", code: `// Express 5 forwards async rejections automatically; in Express 4 you wrap:
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

app.get("/users/:id", wrap(async (req, res) => {
  const user = await db.user.findUnique({ where: { id: req.params.id } });
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
}));

// Central error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status ?? 500).json({ error: err.message ?? "Server error" });
});` },
            { type: "h", text: "Pagination & filtering" },
            { type: "code", lang: "javascript", code: `// Cursor-based — stable as items are added/removed, scales to huge tables
app.get("/posts", async (req, res) => {
  const limit  = Math.min(parseInt(req.query.limit ?? "20"), 100);
  const cursor = req.query.cursor;
  const items  = await db.post.findMany({
    take: limit + 1,
    ...(cursor && { cursor: { id: cursor }, skip: 1 }),
    orderBy: { createdAt: "desc" },
  });
  const nextCursor = items.length > limit ? items.pop().id : null;
  res.json({ items, nextCursor });
});` },
            { type: "p", text: "Offset pagination (`?page=10`) is fine for small datasets. For anything that grows, cursors are stable when items are inserted or deleted." },
            { type: "h", text: "File uploads & streaming" },
            { type: "code", lang: "javascript", code: `import multer from "multer";
const upload = multer({ limits: { fileSize: 10 * 1024 * 1024 } });   // 10 MB cap

app.post("/upload", upload.single("file"), (req, res) => {
  // For large files: stream directly to S3/R2/Blob instead of buffering in memory
  res.json({ size: req.file.size });
});` },
            { type: "h", text: "WebSockets / real-time" },
            { type: "code", lang: "javascript", code: `import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });
wss.on("connection", (ws) => {
  ws.on("message", (msg) => {
    // broadcast to everyone
    wss.clients.forEach((c) => c.readyState === c.OPEN && c.send(msg.toString()));
  });
});` },
            { type: "callout", variant: "info", text: "Before reaching for WebSockets, consider Server-Sent Events (one-way, simpler, works over HTTP) or just smart polling. WebSockets pay off for chat, multiplayer, live cursors — bi-directional, low-latency." },
            { type: "quiz", question: "Why is cursor-based pagination usually preferred over offset pagination for big lists?", options: ["It's required by REST", "Cursors stay stable when items are inserted/deleted mid-list, and they don't get slower as you go deeper", "Offset pagination doesn't work in Postgres", "Cursors are encrypted"], answer: 1, explanation: "Offsets count rows from the start — at page 1000 the DB scans 20,000 rows to skip 19,980. Cursors point at the last seen id and continue from there — constant time and they don't shift when data changes." },
          ],
        },
        {
          slug: "ship-it",
          title: "Ship It: Testing, Logging, Docker, Deploy",
          summary: "Test with Vitest+Supertest, log right, package with Docker, and deploy somewhere.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "An API that's not tested, logged, packaged, and deployed isn't a product. Each of these is small individually and huge in aggregate." },
            { type: "h", text: "Testing routes with Vitest + Supertest" },
            { type: "code", lang: "javascript", code: `import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./app";

describe("GET /health", () => {
  it("returns ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });
});` },
            { type: "h", text: "Logging — structured, not console.log" },
            { type: "code", lang: "javascript", code: `import pino from "pino";
export const log = pino({ level: process.env.LOG_LEVEL ?? "info" });

log.info({ userId, route: req.url }, "request handled");
log.error({ err }, "payment failed");` },
            { type: "p", text: "Plain `console.log` is fine in dev. Production wants structured JSON logs you can search by field — pino, Winston, or your framework's built-in logger. Pair with an error tracker (Sentry, Rollbar) for stack traces with context." },
            { type: "h", text: "Docker — package once, run anywhere" },
            { type: "code", lang: "dockerfile", code: `# Multi-stage build keeps the final image small
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package*.json ./
EXPOSE 3000
CMD ["node", "dist/server.js"]` },
            { type: "h", text: "Deploying somewhere real" },
            { type: "list", items: [
              "Easiest: Render, Railway, Fly.io — point at your GitHub repo, set env vars, done. They auto-build and run your Dockerfile or detect Node.",
              "Vercel runs Node functions (and full Express apps) on Fluid Compute with zero config — git push → live.",
              "Heavier: a cloud VM (DO, Hetzner, AWS EC2) gives full control and full responsibility.",
              "For long-running websockets, prefer always-on hosts (Render/Railway/Fly) over per-request platforms unless they explicitly support sockets.",
            ] },
            { type: "callout", variant: "tip", text: "Smallest production checklist: a `/health` endpoint, structured logs, an error tracker, automated DB migrations on deploy, and `NODE_ENV=production`. Skip these and the 2 a.m. pages start." },
            { type: "quiz", question: "Why use a multi-stage Docker build for a Node app?", options: ["Docker requires it", "The final image excludes build-time tools (compilers, dev deps), keeping the production image small and the attack surface low", "It builds faster", "Single-stage Dockerfiles don't work with npm"], answer: 1, explanation: "Stage 1 has everything needed to build (typescript, build tools, dev dependencies). Stage 2 starts fresh and only copies the built output + production deps. Smaller image, faster pulls, fewer things that can be exploited." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* Python                                                                  */
/* ----------------------------------------------------------------------- */

const python: Track = {
  slug: "python",
  title: "Python",
  short: "Python",
  tagline: "A clean, readable language for web backends, data, and scripting.",
  description:
    "Python is a great alternative backend language — readable syntax, huge ecosystem, and frameworks like FastAPI and Django. Learn the basics, then build a typed JSON API with FastAPI.",
  emoji: "🐍",
  gradient: "from-blue-600 to-indigo-500",
  level: "Beginner",
  hours: 12,
  prerequisites: [],
  modules: [
    {
      slug: "python-for-web",
      title: "Python for Web Developers",
      summary: "Syntax, data structures, functions and modules, then a real API with FastAPI.",
      lessons: [
        {
          slug: "python-basics",
          title: "Python Basics",
          summary: "Variables, types, indentation, conditionals, and loops.",
          minutes: 12,
          body: [
            { type: "p", text: "Python is known for clean, readable syntax. There are no curly braces or semicolons — blocks are defined by indentation (4 spaces, consistently)." },
            { type: "code", lang: "python", code: `# variables — no keyword needed, dynamically typed
name = "Ada"
age = 36
height = 1.7
is_active = True
nothing = None

# f-strings for interpolation
print(f"{name} is {age} years old")

# conditionals
if age >= 18:
    print("adult")
elif age >= 13:
    print("teen")
else:
    print("child")` },
            { type: "h", text: "Loops" },
            { type: "code", lang: "python", code: `for i in range(3):          # 0, 1, 2
    print(i)

names = ["Ada", "Grace", "Linus"]
for n in names:
    print(n)

count = 0
while count < 5:
    count += 1               # no ++ in Python` },
            { type: "h", text: "Running Python" },
            { type: "code", lang: "bash", code: `python3 --version
python3 script.py        # run a file
python3                  # interactive REPL — great for experimenting` },
            { type: "callout", variant: "warn", text: "Indentation is part of the syntax, not just style. Mixing tabs and spaces, or inconsistent indent levels, is a real error in Python." },
            { type: "quiz", question: "How does Python define a block of code (like the body of an `if`)?", options: ["Curly braces { }", "The `do`/`end` keywords", "Consistent indentation", "Parentheses ( )"], answer: 2, explanation: "Python uses indentation (conventionally 4 spaces) to delimit blocks — there are no braces." },
          ],
        },
        {
          slug: "data-structures",
          title: "Data Structures & Comprehensions",
          summary: "Lists, dicts, tuples, sets — and the famously concise list comprehension.",
          minutes: 13,
          body: [
            { type: "p", text: "Python's core containers cover most needs: list (ordered, mutable), dict (key/value), tuple (ordered, immutable), and set (unique values)." },
            { type: "code", lang: "python", code: `# list
fruits = ["apple", "banana", "cherry"]
fruits.append("date")
fruits[0]                     # "apple"
fruits[-1]                    # "date" (negative indexes count from the end)
fruits[1:3]                   # ["banana", "cherry"] (slicing)

# dict
user = {"name": "Ada", "age": 36}
user["name"]                  # "Ada"
user["email"] = "ada@x.com"   # add a key
user.get("phone", "n/a")      # safe access with a default

# tuple — fixed, often used for records
point = (3, 4)
x, y = point                  # unpacking

# set — automatic de-duplication
tags = {"py", "web", "py"}    # {"py", "web"}` },
            { type: "h", text: "Comprehensions" },
            { type: "code", lang: "python", code: `nums = [1, 2, 3, 4, 5]

squares = [n * n for n in nums]              # [1, 4, 9, 16, 25]
evens   = [n for n in nums if n % 2 == 0]    # [2, 4]
lengths = {w: len(w) for w in ["hi", "bye"]} # {"hi": 2, "bye": 3}` },
            { type: "callout", variant: "tip", text: "Comprehensions are the Pythonic replacement for many map()/filter() loops. Keep them short — if it doesn't fit comfortably on one line, use a regular for loop." },
            { type: "quiz", question: "What does `[n * 2 for n in nums]` produce?", options: ["A new list with every element of nums doubled", "It modifies nums in place", "A dictionary", "The sum of nums times 2"], answer: 0, explanation: "That's a list comprehension: it builds and returns a brand-new list containing n*2 for each n in nums." },
          ],
        },
        {
          slug: "functions-and-modules",
          level: "Intermediate",
          title: "Functions, Modules & Virtual Environments",
          summary: "def, default & keyword args, importing code, and isolating project dependencies.",
          minutes: 13,
          body: [
            { type: "p", text: "Functions are defined with def. Python supports positional args, default values, keyword arguments, and *args/**kwargs for variable-length arguments." },
            { type: "code", lang: "python", code: `def greet(name, greeting="Hello", excited=False):
    punctuation = "!" if excited else "."
    return f"{greeting}, {name}{punctuation}"

greet("Ada")                          # "Hello, Ada."
greet("Ada", excited=True)            # "Hello, Ada!"
greet("Ada", greeting="Hi")           # "Hi, Ada."

# type hints are optional but recommended
def add(a: int, b: int) -> int:
    return a + b` },
            { type: "h", text: "Modules" },
            { type: "code", lang: "python", code: `# math_utils.py
def double(n):
    return n * 2

# main.py
from math_utils import double
import json                       # standard library
import requests                   # third-party (must be installed)

print(double(21))` },
            { type: "h", text: "Virtual environments" },
            { type: "code", lang: "bash", code: `python3 -m venv .venv          # create an isolated environment
source .venv/bin/activate      # activate it (Windows: .venv\\Scripts\\activate)
pip install fastapi uvicorn    # install into THIS project only
pip freeze > requirements.txt  # record dependencies` },
            { type: "callout", variant: "info", text: "Always work inside a virtual environment per project. It keeps each project's dependencies separate — the Python equivalent of node_modules + package.json." },
            { type: "quiz", question: "What is a Python virtual environment for?", options: ["Running Python in the cloud", "Isolating one project's installed packages from others", "Making Python run faster", "Writing virtual reality apps"], answer: 1, explanation: "A venv gives each project its own isolated set of installed packages, so versions don't clash across projects." },
          ],
        },
        {
          slug: "fastapi-intro",
          level: "Advanced",
          title: "Building an API with FastAPI",
          summary: "A typed, auto-documented JSON API in a few lines using FastAPI and Pydantic.",
          minutes: 16,
          body: [
            { type: "p", text: "FastAPI is a modern Python web framework. You declare routes as functions with type hints; it validates input, serializes output, and generates interactive API docs automatically." },
            { type: "code", lang: "bash", code: `python3 -m venv .venv && source .venv/bin/activate
pip install "fastapi[standard]"
# create main.py (below), then:
fastapi dev main.py            # http://127.0.0.1:8000  (docs at /docs)` },
            { type: "code", lang: "python", code: `# main.py
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI()

class Todo(BaseModel):
    text: str
    done: bool = False

todos: dict[int, Todo] = {}
next_id = 1

@app.get("/todos")
def list_todos():
    return todos

@app.get("/todos/{todo_id}")
def get_todo(todo_id: int):
    if todo_id not in todos:
        raise HTTPException(status_code=404, detail="Not found")
    return todos[todo_id]

@app.post("/todos", status_code=201)
def create_todo(todo: Todo):       # body is validated against the Todo model
    global next_id
    todos[next_id] = todo
    next_id += 1
    return {"id": next_id - 1, **todo.model_dump()}` },
            { type: "callout", variant: "tip", text: "Open http://127.0.0.1:8000/docs — FastAPI gives you a full interactive Swagger UI for free, generated from your type hints. Great for testing as you build." },
            { type: "callout", variant: "info", text: "FastAPI ≈ Express in the Python world. Django is the heavier, batteries-included option (admin panel, ORM, auth) — worth knowing once you're comfortable here." },
            { type: "quiz", question: "How does FastAPI know how to validate the JSON body of a POST request?", options: ["You write manual if-checks", "From a Pydantic model used as a type hint on the route function's parameter", "It doesn't validate anything", "From a separate config file"], answer: 1, explanation: "Annotating a parameter with a Pydantic BaseModel subclass tells FastAPI to parse and validate the request body against that schema automatically." },
          ],
        },
      ],
    },
    {
      slug: "pythonic-code-and-frameworks",
      title: "Pythonic Code & Web Frameworks",
      summary: "Idiomatic Python features, plus FastAPI and Django at a glance.",
      level: "Intermediate",
      lessons: [
        {
          slug: "language-depth",
          title: "Pythonic Python: Classes, with, Decorators, Type Hints",
          summary: "Four features that mark the jump from 'writes Python' to 'reads like a Pythonista'.",
          minutes: 15,
          level: "Intermediate",
          body: [
            { type: "p", text: "Past the basics, four idioms dominate idiomatic Python: classes for stateful objects, `with` for safe resource handling, decorators for cross-cutting behaviour, and type hints to keep big codebases honest." },
            { type: "h", text: "Classes & OOP" },
            { type: "code", lang: "python", code: `from dataclasses import dataclass

@dataclass
class User:
    id: str
    email: str
    admin: bool = False

    def display_name(self) -> str:
        return self.email.split("@")[0]

ada = User(id="1", email="ada@example.com")
print(ada.display_name())   # "ada"` },
            { type: "p", text: "`@dataclass` writes the `__init__`, `__repr__`, and `__eq__` for you — most data classes are one line. Prefer it over hand-rolled boilerplate." },
            { type: "h", text: "Exceptions & `with` (context managers)" },
            { type: "code", lang: "python", code: `try:
    with open("notes.txt") as f:        # file closed automatically, even on error
        data = f.read()
except FileNotFoundError:
    data = ""

# Custom context manager
from contextlib import contextmanager

@contextmanager
def timer(label):
    import time; start = time.perf_counter()
    try:
        yield
    finally:
        print(label, "took", time.perf_counter() - start, "s")

with timer("load"):
    load_data()` },
            { type: "h", text: "Decorators: cross-cutting behaviour" },
            { type: "code", lang: "python", code: `import functools, time

def retry(times=3):
    def deco(fn):
        @functools.wraps(fn)
        def wrapper(*args, **kw):
            for attempt in range(times):
                try:    return fn(*args, **kw)
                except Exception:
                    if attempt == times - 1: raise
                    time.sleep(0.5 * (attempt + 1))
        return wrapper
    return deco

@retry(times=4)
def fetch_thing():
    ...` },
            { type: "h", text: "Type hints (+ mypy)" },
            { type: "code", lang: "python", code: `def total(prices: list[float], tax: float = 0.0) -> float:
    return sum(prices) * (1 + tax)

# Run a type checker on your code:
#   pip install mypy
#   mypy src/` },
            { type: "callout", variant: "info", text: "Type hints are optional and erased at runtime — they're for tools (mypy/pyright), editors, and humans. Pair with `from __future__ import annotations` in older Pythons; on 3.10+, modern syntax (`list[int]`, `X | None`) just works." },
            { type: "quiz", question: "Why use `with open(path) as f:` instead of `f = open(path); ...; f.close()`?", options: ["It's shorter", "`with` guarantees the file is closed even if an exception is raised in the block — no leaks", "It's required for binary files", "open() returns a string"], answer: 1, explanation: "A context manager defines what 'enter' and 'exit' mean for a resource. The `with` block ALWAYS runs the exit (close), even if the body throws. That's why all I/O, locks, DB sessions etc. use it." },
          ],
        },
        {
          slug: "web-frameworks",
          title: "Web Frameworks: FastAPI, Django & Flask",
          summary: "Three Python web frameworks, what each is great at, and a working FastAPI app.",
          minutes: 15,
          level: "Intermediate",
          body: [
            { type: "p", text: "Python's web story has three big names. They overlap, but each has a sweet spot — pick by what you're building, not by language preference." },
            { type: "h", text: "FastAPI: typed, async, JSON-first" },
            { type: "code", lang: "python", code: `from fastapi import FastAPI, Depends
from pydantic import BaseModel

app = FastAPI()

class PostIn(BaseModel):
    title: str
    body: str

@app.post("/posts", status_code=201)
async def create(post: PostIn, user=Depends(get_current_user)):
    return await db.posts.create(**post.model_dump(), author_id=user.id)` },
            { type: "list", items: [
              "Type hints drive validation (via Pydantic), serialization, AND auto-generated OpenAPI docs at `/docs`.",
              "`async` views run on an event loop — perfect for I/O-heavy APIs talking to a DB or external service.",
              "Sweet spot: REST/JSON APIs, microservices, ML inference endpoints.",
            ] },
            { type: "h", text: "Django: batteries-included monolith" },
            { type: "list", items: [
              "ORM, admin UI, auth, migrations, templating, sessions — all in the box and battle-tested.",
              "Excels at content-heavy sites and dashboards where you'd otherwise rebuild that scaffolding.",
              "Django REST Framework adds API serializers if you want the Django stack with a JSON API.",
            ] },
            { type: "h", text: "Flask: a microframework that scales with care" },
            { type: "code", lang: "python", code: `from flask import Flask, jsonify

app = Flask(__name__)

@app.get("/health")
def health():
    return jsonify(ok=True)` },
            { type: "p", text: "Flask is small and unopinionated: you assemble pieces (SQLAlchemy, Marshmallow, Flask-Login). Great for tiny services and when you want full control. FastAPI has largely replaced it for new JSON APIs." },
            { type: "h", text: "Async views — when they matter" },
            { type: "p", text: "An async view yields to the loop on each `await`, letting one process handle many concurrent requests that are waiting on the DB or another API. Don't bother making CPU-bound code async — it won't help." },
            { type: "callout", variant: "tip", text: "Picking, in one line: new JSON API → FastAPI; full app with auth/admin/templates → Django; tiny service or you want to wire it yourself → Flask." },
            { type: "quiz", question: "When is `async def` likely to give you real performance gains in a Python web app?", options: ["Always — async is just faster", "On I/O-bound endpoints (waiting on DB queries, HTTP calls) where the process can handle other requests during the wait", "On CPU-bound number-crunching", "Only in Django"], answer: 1, explanation: "Async helps when your code spends time WAITING. CPU-bound work blocks the loop and gains nothing — use a thread pool or a separate worker for that." },
          ],
        },
      ],
    },
    {
      slug: "data-quality-deploy",
      title: "Data Layer, Quality & Deploy",
      summary: "Postgres with SQLAlchemy, migrations, tests, formatting, and shipping a Python service.",
      level: "Advanced",
      lessons: [
        {
          slug: "data-layer",
          title: "Data Layer: SQLAlchemy, Alembic, Postgres & Pydantic Settings",
          summary: "An ORM you can trust, migrations under version control, and typed config.",
          minutes: 15,
          level: "Advanced",
          body: [
            { type: "p", text: "A Python service usually has the same data backbone: SQLAlchemy (or SQLModel) talks to Postgres, Alembic versions schema changes, Pydantic Settings centralizes config from env vars and `.env`." },
            { type: "h", text: "SQLAlchemy / SQLModel" },
            { type: "code", lang: "python", code: `from sqlmodel import SQLModel, Field, Session, select

class User(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    email: str = Field(unique=True, index=True)

with Session(engine) as session:
    user = session.exec(select(User).where(User.email == email)).first()` },
            { type: "p", text: "SQLModel is SQLAlchemy + Pydantic in one model — the table shape AND the API schema. Plain SQLAlchemy 2.x has the same typed query API if you want them separate." },
            { type: "h", text: "Alembic migrations" },
            { type: "code", lang: "bash", code: `alembic init alembic                    # one-time
alembic revision --autogenerate -m "add posts table"
alembic upgrade head                    # apply pending migrations` },
            { type: "p", text: "Autogenerate compares your models against the DB and writes a migration script. Always review it — autogenerate has corner cases (renames, constraints) where it can produce a destructive diff." },
            { type: "h", text: "Pydantic Settings for typed config" },
            { type: "code", lang: "python", code: `from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str
    jwt_secret: str
    log_level: str = "info"

    class Config:
        env_file = ".env"

settings = Settings()    # raises at startup if a required var is missing` },
            { type: "callout", variant: "tip", text: "Validate config at boot. A clear 'JWT_SECRET is required' on startup is a thousand times better than a 500 the first time the app tries to sign a token. Pydantic Settings turns env vars into typed, validated config." },
            { type: "h", text: "Postgres in production" },
            { type: "list", items: [
              "Use a managed Postgres (Neon, Supabase, RDS) — backups, point-in-time recovery, version upgrades are someone else's problem.",
              "Set a connection pool size that matches your worker count. Too few → contention; too many → DB rejects new connections.",
              "Use `psycopg[binary]` (psycopg 3) as the driver. It supports async if you need it.",
            ] },
            { type: "quiz", question: "What's the value of Pydantic Settings over `os.environ.get(\"DB_URL\")`?", options: ["It's shorter", "It validates required fields and types at startup and fails loudly if anything's missing — instead of a NoneType error deep in your request", "It hides values for security", "It runs migrations"], answer: 1, explanation: "`os.environ.get` returns None if a var is missing, so missing config becomes a runtime NoneType crash later. Pydantic Settings checks everything once at startup with clear error messages." },
          ],
        },
        {
          slug: "quality-and-deployment",
          title: "Quality & Deployment: pytest, Ruff, uv, Docker",
          summary: "A modern Python project setup that's fast to develop and easy to ship.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "Python's tooling has gotten much better. Four pieces give you a tight modern loop: pytest for tests, Ruff for lint+format, uv (or Poetry) for dependencies, and a slim Docker image to deploy." },
            { type: "h", text: "pytest" },
            { type: "code", lang: "python", code: `# test_math.py
import pytest
from app.pricing import total

def test_total_with_tax():
    assert total([100, 200], tax=0.1) == pytest.approx(330.0)

def test_zero_items():
    assert total([]) == 0.0` },
            { type: "p", text: "pytest finds tests automatically, takes plain `assert` (it rewrites them with great error messages), and has a small but powerful fixture system for setup/teardown. `pytest -q` runs them." },
            { type: "h", text: "Ruff — lint AND format" },
            { type: "code", lang: "bash", code: `ruff check .          # lint
ruff format .         # format (replaces Black + isort)` },
            { type: "p", text: "Ruff is a Rust-backed lint + format tool that's so fast you run it on save. It replaces Flake8/pylint/isort/Black with one config in `pyproject.toml`." },
            { type: "h", text: "uv (or Poetry) for dependencies" },
            { type: "code", lang: "bash", code: `uv init             # creates pyproject.toml + venv
uv add fastapi sqlmodel psycopg[binary]
uv add --dev pytest ruff
uv run pytest       # runs in the project's venv` },
            { type: "p", text: "uv is the new default — extremely fast, manages the Python version and the venv. Poetry is the older established alternative. Both replace pip+venv+requirements.txt with a `pyproject.toml`-first workflow." },
            { type: "h", text: "Dockerfile for a Python service" },
            { type: "code", lang: "dockerfile", code: `FROM python:3.13-slim
WORKDIR /app

# Cache deps in their own layer
COPY pyproject.toml uv.lock ./
RUN pip install --no-cache-dir uv && uv sync --frozen --no-dev

COPY . .
EXPOSE 8000
CMD ["uv", "run", "uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]` },
            { type: "callout", variant: "tip", text: "Deploy options: Render/Railway/Fly auto-build the Dockerfile; Vercel runs Python on Fluid Compute (FastAPI/Flask work out of the box). Pair with a managed Postgres and you have a small full backend live in an evening." },
            { type: "quiz", question: "What makes Ruff a notable improvement over the older Python lint/format stack?", options: ["It's written in Python so it's portable", "It's a Rust binary that's orders of magnitude faster — one tool replaces Flake8 + isort + Black + pylint, configured once in pyproject.toml", "It's just a wrapper around Black", "It checks types"], answer: 1, explanation: "Ruff consolidates lint and format into a single, very fast tool. The speed (millions of LOC/second) makes 'run on save' actually pleasant, and the unified config simplifies project setup." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* SQL & Databases                                                         */
/* ----------------------------------------------------------------------- */

const sql: Track = {
  slug: "sql",
  title: "SQL & Databases",
  short: "SQL",
  tagline: "Store, relate, and query the data behind every real app.",
  description:
    "Almost every backend talks to a database. Learn the relational model and SQL — SELECT, INSERT, UPDATE, DELETE, and JOINs — the skills that work the same in PostgreSQL, MySQL, SQLite, and beyond.",
  emoji: "🗄️",
  gradient: "from-violet-600 to-fuchsia-500",
  level: "Beginner",
  hours: 10,
  prerequisites: [],
  modules: [
    {
      slug: "databases-and-sql",
      title: "Databases & SQL",
      summary: "The relational model, then reading, writing, and joining data with SQL.",
      lessons: [
        {
          slug: "relational-databases",
          title: "Relational Databases 101",
          summary: "Tables, rows, columns, primary keys, foreign keys, and where SQL fits.",
          minutes: 10,
          body: [
            { type: "p", text: "A relational database stores data in tables — like spreadsheets. Each table has columns (fields with a type) and rows (records). SQL (Structured Query Language) is how you talk to it." },
            { type: "code", lang: "sql", code: `-- Define a table
CREATE TABLE users (
  id         SERIAL PRIMARY KEY,        -- unique identifier, auto-incremented
  name       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE posts (
  id        SERIAL PRIMARY KEY,
  user_id   INTEGER NOT NULL REFERENCES users(id),  -- foreign key
  title     TEXT NOT NULL,
  body      TEXT,
  published BOOLEAN DEFAULT false
);` },
            { type: "h", text: "Keys & relationships" },
            { type: "list", items: [
              "Primary key — uniquely identifies a row (usually id).",
              "Foreign key — a column that points to another table's primary key (posts.user_id → users.id).",
              "This is how you model relationships: one user has many posts; each post belongs to one user.",
            ] },
            { type: "callout", variant: "info", text: "Popular SQL databases: PostgreSQL (the modern default), MySQL/MariaDB, SQLite (a single file — perfect for learning and small apps). The SQL you learn transfers across all of them." },
            { type: "quiz", question: "What is a foreign key?", options: ["A password for the database", "A column that references the primary key of another table", "The first column in a table", "A key from a different database server"], answer: 1, explanation: "A foreign key links rows across tables by referencing another table's primary key — that's how relationships (one-to-many, many-to-many) are modeled." },
          ],
        },
        {
          slug: "select-queries",
          title: "Querying with SELECT",
          summary: "Filtering with WHERE, sorting, limiting, and aggregating data.",
          minutes: 14,
          body: [
            { type: "p", text: "SELECT reads data. You choose columns, filter rows, sort, limit, and aggregate. It's the statement you'll write most." },
            { type: "code", lang: "sql", code: `-- all columns, all rows
SELECT * FROM users;

-- specific columns
SELECT id, name, email FROM users;

-- filter rows
SELECT * FROM posts WHERE published = true;
SELECT * FROM users WHERE name = 'Ada' AND created_at > '2026-01-01';
SELECT * FROM posts WHERE title LIKE '%SQL%';   -- pattern match
SELECT * FROM users WHERE id IN (1, 2, 3);

-- sort and limit
SELECT * FROM posts ORDER BY created_at DESC LIMIT 10;

-- pagination
SELECT * FROM posts ORDER BY id LIMIT 20 OFFSET 40;  -- page 3 of 20` },
            { type: "h", text: "Aggregates & grouping" },
            { type: "code", lang: "sql", code: `SELECT COUNT(*) FROM users;                       -- total users
SELECT COUNT(*) FROM posts WHERE published = true; -- published count

-- how many posts per user?
SELECT user_id, COUNT(*) AS post_count
FROM posts
GROUP BY user_id
ORDER BY post_count DESC;

-- only groups matching a condition: HAVING (like WHERE, but for groups)
SELECT user_id, COUNT(*) AS post_count
FROM posts
GROUP BY user_id
HAVING COUNT(*) > 5;` },
            { type: "callout", variant: "tip", text: "Order of clauses (and roughly the order they execute): FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Memorize this and complex queries stop being mysterious." },
            { type: "quiz", question: "Which clause filters rows BEFORE they're grouped?", options: ["HAVING", "WHERE", "ORDER BY", "LIMIT"], answer: 1, explanation: "WHERE filters individual rows before grouping; HAVING filters the groups produced by GROUP BY afterward." },
          ],
        },
        {
          slug: "mutations",
          level: "Intermediate",
          title: "Inserting, Updating & Deleting",
          summary: "Writing data safely — and the WHERE clause that prevents disasters.",
          minutes: 11,
          body: [
            { type: "p", text: "INSERT adds rows, UPDATE changes them, DELETE removes them. Together with SELECT these are the 'CRUD' operations (Create, Read, Update, Delete) behind every app." },
            { type: "code", lang: "sql", code: `-- INSERT
INSERT INTO users (name, email)
VALUES ('Ada Lovelace', 'ada@example.com');

-- insert multiple rows
INSERT INTO users (name, email) VALUES
  ('Grace Hopper', 'grace@example.com'),
  ('Linus Torvalds', 'linus@example.com');

-- insert and get the new row back (PostgreSQL)
INSERT INTO posts (user_id, title) VALUES (1, 'Hello SQL')
RETURNING id, created_at;` },
            { type: "code", lang: "sql", code: `-- UPDATE — the WHERE clause decides which rows change
UPDATE posts SET published = true WHERE id = 7;
UPDATE users SET name = 'Ada B. Lovelace' WHERE email = 'ada@example.com';

-- DELETE
DELETE FROM posts WHERE published = false AND created_at < '2025-01-01';` },
            { type: "callout", variant: "warn", text: "UPDATE and DELETE without a WHERE clause hit EVERY row in the table. Always write (and double-check) the WHERE first. In a real database, run a SELECT with the same WHERE to preview what you're about to change." },
            { type: "h", text: "Transactions" },
            { type: "code", lang: "sql", code: `BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;            -- both succeed together, or ROLLBACK to undo both` },
            { type: "quiz", question: "What happens if you run `DELETE FROM posts;` with no WHERE clause?", options: ["Nothing — it's a syntax error", "It deletes only the first row", "It deletes every row in the posts table", "It asks for confirmation"], answer: 2, explanation: "Without WHERE, DELETE (and UPDATE) applies to all rows. The database won't stop you — always include and verify a WHERE clause." },
          ],
        },
        {
          slug: "joins",
          level: "Advanced",
          title: "Joins & Relationships",
          summary: "Combining data from multiple tables — INNER, LEFT, and the mental model.",
          minutes: 15,
          body: [
            { type: "p", text: "Data lives in separate tables (users, posts, comments). A JOIN combines rows from two tables based on a related column — usually a foreign key matching a primary key." },
            { type: "code", lang: "sql", code: `-- Each post with its author's name
SELECT posts.title, posts.created_at, users.name AS author
FROM posts
JOIN users ON users.id = posts.user_id
ORDER BY posts.created_at DESC;

-- with table aliases (common shorthand)
SELECT p.title, u.name AS author
FROM posts p
JOIN users u ON u.id = p.user_id
WHERE p.published = true;` },
            { type: "h", text: "INNER vs LEFT join" },
            { type: "list", items: [
              "INNER JOIN (just 'JOIN') — only rows that match in BOTH tables.",
              "LEFT JOIN — every row from the left table, plus matches from the right (NULLs where there's no match).",
              "Use LEFT JOIN when you want, say, all users including those with zero posts.",
            ] },
            { type: "code", lang: "sql", code: `-- Every user and how many posts they have (including 0)
SELECT u.name, COUNT(p.id) AS post_count
FROM users u
LEFT JOIN posts p ON p.user_id = u.id
GROUP BY u.id, u.name
ORDER BY post_count DESC;` },
            { type: "callout", variant: "info", text: "In application code you'll often use an ORM (Prisma, Drizzle, SQLAlchemy, ActiveRecord) that writes these JOINs for you. But understanding the SQL underneath is what lets you debug slow queries and design good schemas." },
            { type: "quiz", question: "You want a list of ALL users, including those who have never written a post. Which join?", options: ["INNER JOIN", "LEFT JOIN (users on the left)", "No join — impossible in SQL", "CROSS JOIN"], answer: 1, explanation: "A LEFT JOIN keeps every row from the left table (users) even when there's no matching post, filling the post columns with NULL." },
          ],
        },
      ],
    },
    {
      slug: "schema-and-correctness",
      title: "Schema Design & Correctness",
      summary: "Model your domain cleanly, then keep the data trustworthy with constraints and transactions.",
      level: "Intermediate",
      lessons: [
        {
          slug: "schema-design",
          title: "Schema Design: Normalization, Joins & Modeling",
          summary: "Tables that capture relationships honestly — and the few times you bend the rules.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "A good schema makes queries simple; a bad schema makes every query a fight. The default move is to normalize: each fact in one place." },
            { type: "h", text: "Normalization (1NF → 3NF) in one breath" },
            { type: "list", items: [
              "1NF — every cell holds a single value (no comma-separated lists, no JSON blob you'll later regret).",
              "2NF — every non-key column depends on the WHOLE primary key (no partial dependencies in composite keys).",
              "3NF — non-key columns depend only on the key (no 'transitive' dependencies — if you store the user's email AND zip code, the city belongs on the zip code's own table, not on the user).",
              "In practice: get to 3NF, then break the rule deliberately where it pays (see denormalization, next module).",
            ] },
            { type: "h", text: "Many-to-many: the join table" },
            { type: "code", lang: "sql", code: `CREATE TABLE users    (id BIGSERIAL PRIMARY KEY, email TEXT UNIQUE NOT NULL);
CREATE TABLE projects (id BIGSERIAL PRIMARY KEY, name TEXT NOT NULL);

-- a user can be on many projects; a project has many users
CREATE TABLE memberships (
  user_id    BIGINT NOT NULL REFERENCES users(id)    ON DELETE CASCADE,
  project_id BIGINT NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  role       TEXT   NOT NULL DEFAULT 'member',
  PRIMARY KEY (user_id, project_id)
);` },
            { type: "p", text: "A many-to-many always lives in its own table. Bonus: that table is also where you put attributes of the relationship (`role`, `joined_at`)." },
            { type: "h", text: "Soft deletes & timestamps" },
            { type: "code", lang: "sql", code: `CREATE TABLE posts (
  id          BIGSERIAL PRIMARY KEY,
  title       TEXT      NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at  TIMESTAMPTZ                          -- NULL = active
);

-- "live" rows
SELECT * FROM posts WHERE deleted_at IS NULL;` },
            { type: "p", text: "`created_at` / `updated_at` on everything — you'll want them. Soft delete (a `deleted_at` timestamp) keeps a recoverable trail; only use it when you actually need it, and remember every query has to filter for it." },
            { type: "h", text: "Modeling real domains" },
            { type: "list", items: [
              "Write down the nouns (User, Order, Product). One table each.",
              "Write the relationships (a User has many Orders; an Order has many Products through OrderItems).",
              "For each relationship, pick: one-to-many → foreign key; many-to-many → join table.",
              "Resist storing 'just JSON' for things you'll filter on later — that's just deferred pain.",
            ] },
            { type: "callout", variant: "tip", text: "When two columns ALWAYS travel together (`country` + `country_code`), they belong on their own reference table. Future-you will be very happy when the country list changes." },
            { type: "quiz", question: "You're modeling a tagging system: a post can have many tags, a tag can be on many posts. The schema should be…", options: ["A `tags TEXT[]` column on posts", "A `posts` table, a `tags` table, and a `post_tags` join table with (post_id, tag_id)", "A JSON column on posts", "Two FK columns on posts: tag1_id and tag2_id"], answer: 1, explanation: "Many-to-many → join table. It's queryable (`WHERE tag_id = …`), enforceable (UNIQUE, FK constraints), and extensible (add columns about the relationship, like `pinned`). The array/JSON shortcuts feel quick and become brittle." },
          ],
        },
        {
          slug: "correctness",
          title: "Correctness: Transactions, Constraints, Migrations & Backups",
          summary: "The mechanisms that keep your data trustworthy under concurrency and change.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "A schema only stays correct if the database enforces invariants, code uses transactions for multi-step changes, every schema change is versioned, and backups exist." },
            { type: "h", text: "Transactions & isolation levels" },
            { type: "code", lang: "sql", code: `BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;
-- if either UPDATE fails, ROLLBACK leaves both balances unchanged` },
            { type: "list", items: [
              "READ COMMITTED — Postgres default. You won't see uncommitted changes; you might see different snapshots between two reads.",
              "REPEATABLE READ — within one transaction, repeated reads return the same data, even if others commit.",
              "SERIALIZABLE — strongest; concurrent transactions are scheduled as if they ran one after another. Pays in retries on conflicts.",
              "Higher isolation costs more (locks/retries). Reach for it only where the invariant truly demands it (money, inventory).",
            ] },
            { type: "h", text: "Constraints catch bugs at write time" },
            { type: "code", lang: "sql", code: `CREATE TABLE orders (
  id          BIGSERIAL PRIMARY KEY,
  user_id     BIGINT      NOT NULL REFERENCES users(id),
  status      TEXT        NOT NULL CHECK (status IN ('open','paid','cancelled')),
  amount_cents INTEGER    NOT NULL CHECK (amount_cents >= 0),
  email       TEXT        NOT NULL,
  UNIQUE (user_id, status)        -- e.g. one open order per user
);` },
            { type: "p", text: "Every constraint is a bug the database refuses to let you create. NOT NULL, CHECK, UNIQUE, FOREIGN KEY — they're all cheap and they all save you from 'this should never happen' incidents." },
            { type: "h", text: "Migrations & schema versioning" },
            { type: "code", lang: "sql", code: `-- 20260513_add_priority_to_tasks.sql
ALTER TABLE tasks ADD COLUMN priority SMALLINT NOT NULL DEFAULT 0;
-- backfill is implicit via DEFAULT; the migration is now safe to deploy` },
            { type: "list", items: [
              "Every schema change is a numbered migration file checked into git.",
              "Tools: Prisma Migrate / Drizzle Kit (JS), Alembic (Python), `db-migrate`, `node-pg-migrate`, Rails migrations, etc.",
              "Apply forward only in production; revert by writing a NEW migration that undoes the change.",
            ] },
            { type: "h", text: "Backups" },
            { type: "list", items: [
              "Managed Postgres (Neon, Supabase, RDS) → backups + point-in-time recovery come with the box. Enable them.",
              "Self-hosted → schedule `pg_dump` (or use Barman / WAL-G for PITR). Store snapshots OFF the same host.",
              "Test the restore. A backup you've never restored is a hope, not a backup.",
            ] },
            { type: "callout", variant: "warn", text: "Two destructive schema changes that need care: dropping a column (deploy code that stops using it FIRST), and renaming (do it in two steps — add new, copy, switch reads, drop old). 'Online migrations' are mostly about not doing these all at once." },
            { type: "quiz", question: "What does wrapping two UPDATEs in `BEGIN; ... COMMIT;` guarantee?", options: ["The UPDATEs run faster", "Atomicity: either BOTH apply or NEITHER applies — no half-state if one fails", "The rows are locked forever", "It works without a primary key"], answer: 1, explanation: "Transactions are about atomic groups of changes. If anything in the BEGIN..COMMIT block fails, the database rolls everything back so the data never reaches an inconsistent intermediate state." },
          ],
        },
      ],
    },
    {
      slug: "perf-and-beyond-relational",
      title: "Performance & Beyond Relational",
      summary: "Make queries fast, and know when to reach for non-relational stores.",
      level: "Advanced",
      lessons: [
        {
          slug: "performance",
          title: "Performance: Indexes, EXPLAIN & N+1",
          summary: "The three biggest wins on most slow queries, in order: indexes, fixing N+1, and pooling.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "Most slow database problems are one of three things: a query missing an index, an N+1 in the application, or an exhausted connection pool. They're also the three things with the biggest payoff to fix." },
            { type: "h", text: "Indexes & EXPLAIN" },
            { type: "code", lang: "sql", code: `-- The query is slow; what's the database actually doing?
EXPLAIN ANALYZE
SELECT * FROM orders WHERE user_id = 42 ORDER BY created_at DESC LIMIT 20;

-- "Seq Scan on orders" with 5,000,000 rows? Add an index:
CREATE INDEX orders_user_id_created_at_idx
  ON orders (user_id, created_at DESC);` },
            { type: "list", items: [
              "Index foreign keys you join/filter on, plus columns in `WHERE`/`ORDER BY` clauses.",
              "Composite indexes match left-to-right: `(user_id, created_at)` serves queries filtering by `user_id` and optionally sorted by `created_at`.",
              "Every index speeds reads and slows writes — don't index every column. Profile first.",
            ] },
            { type: "h", text: "The N+1 problem" },
            { type: "code", lang: "javascript", code: `// ❌ N+1: 1 query for posts + N queries for each author
const posts = await db.post.findMany();
for (const p of posts) {
  p.author = await db.user.findUnique({ where: { id: p.authorId } });
}

// ✅ 2 queries (or one JOIN)
const posts = await db.post.findMany({ include: { author: true } });` },
            { type: "p", text: "N+1 is the most common silent performance bug. Symptoms: a page that's fast with 5 items, terrible with 500. Most ORMs have an `include` / `with` / `select_related` to fetch related data in one go — use it." },
            { type: "h", text: "When to denormalize" },
            { type: "p", text: "Sometimes a counter, a precomputed total, or a duplicated label is worth keeping in sync to skip an expensive JOIN on the read path. The price is keeping it accurate — usually via a trigger, a materialized view, or app-level care on writes." },
            { type: "h", text: "Connection pooling" },
            { type: "list", items: [
              "Each query needs a connection. Opening one per request is slow; databases also cap concurrent connections (often 100 or fewer).",
              "App-side pool: `pg` / `mysql2` / SQLAlchemy keep N open and reuse them.",
              "Across many app processes (or serverless), use an EXTERNAL pooler — PgBouncer, Neon's pooler. Otherwise a traffic spike exhausts the DB.",
            ] },
            { type: "callout", variant: "tip", text: "Performance order of operations: 1) reproduce the slow query, 2) `EXPLAIN ANALYZE` it, 3) add the missing index, 4) check for N+1 from the app, 5) only then consider denormalizing or rewriting. Skipping steps wastes weeks." },
            { type: "quiz", question: "A page loads a list of 200 blog posts; it's slow. The server makes 1 query for posts + 200 queries each fetching that post's author. What's this called and what fixes it?", options: ["A race condition; fix with locks", "An N+1 query; fix by fetching authors in a single JOIN / include / IN(...)", "A deadlock; restart the DB", "A leak; add timeouts"], answer: 1, explanation: "Classic N+1 — one parent query spawning N child queries. The fix is to fetch the related rows in one go (a JOIN, `include`/`with` in the ORM, or a single `WHERE author_id IN (...)`)." },
          ],
        },
        {
          slug: "beyond-relational",
          title: "Beyond Relational: ORMs, NoSQL, Redis & Search",
          summary: "Where relational stops being the best tool — document, key/value, and search stores.",
          minutes: 13,
          level: "Advanced",
          body: [
            { type: "p", text: "Postgres can carry most apps from prototype to scale. But three non-relational stores show up so often that knowing what each is good for keeps you from forcing the wrong tool: MongoDB, Redis, and a search engine." },
            { type: "h", text: "ORMs, briefly" },
            { type: "list", items: [
              "Prisma — schema-first, fully typed client, batteries-included migrations. Great DX.",
              "Drizzle — SQL-first, lightweight, types on top of queries that look like SQL.",
              "SQLAlchemy / SQLModel — Python's mature ORM, async-capable.",
              "Or none — raw SQL via `pg`/`psycopg` is fine for small services and gives you the most control.",
            ] },
            { type: "h", text: "MongoDB (document store)" },
            { type: "code", lang: "javascript", code: `// One document per logical thing — joins are rarer
db.users.insertOne({
  _id: "u_42",
  email: "ada@example.com",
  profile: { name: "Ada", city: "London" },
  tags: ["math", "computing"],
});

db.users.find({ "profile.city": "London", tags: "math" });` },
            { type: "p", text: "Best fit: data that's read mostly as nested objects (CMS pages, event payloads, anything you'd 'render whole'). Worse fit: heavily-relational data where you'd otherwise JOIN — that's Postgres's home turf, and Mongo's pain points." },
            { type: "h", text: "Redis (key/value, in-memory)" },
            { type: "code", lang: "javascript", code: `await redis.set(\`session:\${id}\`, JSON.stringify(data), { EX: 60 * 60 });   // 1h TTL
const cached = await redis.get(\`page:\${slug}\`);
await redis.incr(\`rate:\${ip}\`);                                        // rate limiting` },
            { type: "list", items: [
              "Caches (page fragments, expensive query results, with TTLs).",
              "Sessions and rate-limit counters.",
              "Pub/sub and queues (BullMQ runs on Redis).",
              "It's RAM-fast and not a primary database — use it WITH Postgres, not instead of.",
            ] },
            { type: "h", text: "Full-text & vector search" },
            { type: "list", items: [
              "Postgres has built-in full-text search (`tsvector`/`tsquery`) — plenty for moderate-volume sites, no extra service.",
              "Dedicated engines (Elasticsearch, OpenSearch, Meilisearch, Typesense) for huge corpora, faceting, typo tolerance at scale.",
              "Vector search (Postgres + pgvector, Pinecone, Qdrant) for similarity/semantic search — the backbone of RAG and recommendations.",
            ] },
            { type: "callout", variant: "tip", text: "Default: Postgres for primary data, Redis for caching/sessions, Postgres full-text or pgvector until volume forces something bigger. That stack covers a surprising amount of ground." },
            { type: "quiz", question: "When does MongoDB tend to beat Postgres for primary storage?", options: ["Always — it's newer", "When your data is naturally a nested document you read as-a-whole (CMS pages, event payloads) and you rarely need to JOIN", "For financial transactions", "Whenever you use Node.js"], answer: 1, explanation: "Mongo's strength is read-the-whole-document workloads where the natural shape is nested objects. As soon as you're filtering across related entities, Postgres + a proper schema wins on both correctness and query power." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */

/* ======================================================================= */
/* Supporting skills — cross-cutting tracks that tie the languages together  */
/* ======================================================================= */

/* ----------------------------------------------------------------------- */
/* The Command Line & Git                                                  */
/* ----------------------------------------------------------------------- */

const commandLineGit: Track = {
  slug: "command-line-git",
  title: "The Command Line & Git",
  short: "CLI & Git",
  tagline: "Drive your computer with words, and never lose your work.",
  description:
    "The terminal looks scary and is actually just a text box that runs commands. Git is the time machine every project needs. This track gets you comfortable with both — moving around the filesystem, and saving, undoing, and sharing code with Git and GitHub.",
  emoji: "🖥️",
  gradient: "from-slate-500 to-zinc-700",
  level: "Beginner",
  hours: 5,
  category: "supporting",
  prerequisites: [],
  modules: [
    {
      slug: "terminal-and-git-basics",
      title: "Terminal & Git Basics",
      summary: "From 'what is this black box' to confidently committing and pushing code.",
      lessons: [
        {
          slug: "meet-the-terminal",
          title: "Meet the Terminal",
          summary: "The shell, the prompt, and the handful of commands you'll use every day.",
          minutes: 10,
          body: [
            { type: "p", text: "The terminal (also called the command line, shell, or console) is a program that lets you type commands instead of clicking. Every command is one line: a program name, then optional arguments. Press Enter and it runs." },
            { type: "p", text: "It feels intimidating because there are no buttons — but you only need about eight commands to be productive, and they're short on purpose." },
            { type: "h", text: "Where am I? Moving around" },
            { type: "flip", title: "Tap each command to see what it does", cards: [
              { front: "pwd", back: "Print Working Directory — shows the folder you're currently 'in'." },
              { front: "ls", back: "List the files and folders here. `ls -a` also shows hidden ones (names starting with a dot)." },
              { front: "cd projects", back: "Change Directory into the `projects` folder. `cd ..` goes up one level, `cd ~` goes to your home folder, and `cd` with nothing also goes home." },
              { front: "mkdir my-app", back: "Make a new directory (folder) called `my-app`." },
              { front: "touch index.html", back: "Create an empty file called `index.html` (or just update its timestamp if it already exists)." },
              { front: "rm notes.txt", back: "Remove (delete) a file. There's no trash can — it's gone. `rm -r folder` deletes a folder and everything in it." },
              { front: "cat README.md", back: "Print a file's contents to the screen." },
              { front: "clear", back: "Wipe the screen clean. (Ctrl+L does the same thing.)" },
            ] },
            { type: "h", text: "Reading a path" },
            { type: "list", items: [
              "`.` — the current folder.",
              "`..` — the parent folder (one level up).",
              "`~` — your home folder (e.g. /home/you or /Users/you).",
              "`/` — the very top of the filesystem (the 'root').",
              "A path like `~/code/my-app/src` is just folders separated by slashes.",
            ] },
            { type: "try", label: "Predict it", lang: "bash", prompt: `~/code$ cd my-app
~/code/my-app$ cd src
~/code/my-app/src$ cd ..
$ pwd`, question: "What does that last `pwd` print?", reveal: "/home/you/code/my-app — `cd ..` moved up exactly one level, from `src` back into `my-app`. Each `cd` changes where the next command runs." },
            { type: "callout", variant: "tip", text: "Two huge time-savers: press Tab to auto-complete a file or folder name, and press the Up arrow to bring back commands you've already run." },
            { type: "callout", variant: "info", text: "On Windows, use Git Bash, WSL, or PowerShell. On macOS/Linux, the built-in Terminal app works. The commands above are the same everywhere apart from a few PowerShell differences." },
            { type: "quiz", question: "You run `cd ~/projects/site` then `cd ..`. Where are you now?", options: ["~/projects/site", "~/projects", "~", "/"], answer: 1, explanation: "`cd ..` goes up exactly one level — from `site` back to `~/projects`." },
          ],
        },
        {
          slug: "git-basics",
          title: "Git: Your Project's Undo History",
          summary: "Repos, commits, and the add → commit loop you'll repeat thousands of times.",
          minutes: 14,
          body: [
            { type: "p", text: "Git is a version control system: it takes snapshots of your project so you can see what changed, go back to a working version, and combine work from different people. A project tracked by Git is called a repository (or repo) — really just your folder plus a hidden `.git` directory holding the history." },
            { type: "h", text: "The three places your code lives" },
            { type: "list", items: [
              "Working directory — your actual files, as you're editing them right now.",
              "Staging area (the 'index') — a holding pen for the changes you want in your next snapshot.",
              "Repository — the timeline of committed snapshots. Permanent history.",
            ] },
            { type: "p", text: "A commit moves changes: working directory → (git add) → staging area → (git commit) → repository. You stage the changes that belong together, then commit them with a message describing what you did." },
            { type: "steps", title: "Starting a repo and making your first commit", items: [
              { label: "git init", detail: "Run this once inside your project folder. It creates the hidden `.git` directory — your folder is now a repo." },
              { label: "git status", detail: "Your most-used command. Shows what's changed, what's staged, and what's untracked. Run it constantly." },
              { label: "git add .", detail: "Stage everything that changed (the `.` means 'this folder and below'). Or stage one file: `git add index.html`." },
              { label: 'git commit -m "Add homepage layout"', detail: "Snapshot the staged changes with a short message. Write messages in the imperative — 'Add X', 'Fix Y' — describing what the commit does." },
              { label: "git log --oneline", detail: "See your history: a list of commits, newest first, each with a short id (hash) and message." },
            ] },
            { type: "code", lang: "bash", code: `cd my-app
git init
# ...edit some files...
git status                       # see what changed
git add .                        # stage all changes
git commit -m "Initial commit"   # snapshot them
git log --oneline                # view history` },
            { type: "callout", variant: "info", text: "Create a `.gitignore` file listing things Git should never track — `node_modules/`, `.env`, build output, `.DS_Store`. Anything matched by it is skipped by `git add`." },
            { type: "callout", variant: "tip", text: "Commit small and often. A commit per logical change ('add login form', 'fix date bug') gives you precise points to roll back to — far better than one giant 'lots of stuff' commit at the end of the day." },
            { type: "try", label: "Predict it", lang: "bash", prompt: `$ echo "hello" > notes.txt
$ git add notes.txt
$ echo "more" >> notes.txt
$ git commit -m "Add notes"
$ git status`, question: "After the commit, does `git status` show notes.txt as clean, or as having changes?", reveal: "It still shows changes! You staged the file when it contained just 'hello', then edited it again before committing. The commit captured the staged version; the second edit ('more') is still sitting unstaged in your working directory. Lesson: `git add` snapshots the file at that moment — re-add after any further edits." },
            { type: "quiz", question: "Which command takes changes from your working directory and puts them in the staging area?", options: ["git commit", "git add", "git status", "git init"], answer: 1, explanation: "`git add` stages changes. `git commit` then moves whatever is currently staged into the permanent history." },
          ],
        },
        {
          slug: "github-and-remotes",
          level: "Intermediate",
          title: "GitHub & Sharing Your Code",
          summary: "Remotes, push/pull, clone, and where branches and pull requests fit in.",
          minutes: 12,
          body: [
            { type: "p", text: "Git runs on your machine. GitHub (and GitLab, Bitbucket, Codeberg…) is a website that hosts a copy of your repo so you can back it up, share it, and collaborate. A hosted copy you've connected to is called a remote, and by convention the main one is named `origin`." },
            { type: "h", text: "Connecting and pushing" },
            { type: "code", lang: "bash", code: `# Create an empty repo on GitHub first, then:
git remote add origin git@github.com:you/my-app.git
git branch -M main                 # name your branch 'main'
git push -u origin main            # upload commits; -u remembers the link
# from now on, just:
git push` },
            { type: "p", text: "`git push` sends your local commits up to the remote. `git pull` brings down commits other people pushed (it's a `fetch` + `merge` in one). When you join an existing project, you start with `git clone`:" },
            { type: "code", lang: "bash", code: `git clone git@github.com:someone/their-app.git
cd their-app
# now you have the full repo + history` },
            { type: "h", text: "Branches & pull requests (the collaboration loop)" },
            { type: "list", items: [
              "A branch is a parallel line of work. `git switch -c add-search` creates one and moves to it.",
              "You commit on the branch, then `git push -u origin add-search` to publish it.",
              "On GitHub you open a pull request (PR): 'please merge add-search into main'. Teammates review it, then it's merged.",
              "Back on your machine: `git switch main && git pull` to bring down the merged work.",
            ] },
            { type: "flip", title: "Push or pull? Tap to check", cards: [
              { front: "I made commits locally and want them on GitHub.", back: "git push" },
              { front: "A teammate merged a PR and I want their changes.", back: "git pull" },
              { front: "I'm starting work on a repo I don't have a copy of yet.", back: "git clone <url>" },
              { front: "git push is rejected — 'remote has changes you don't have locally'.", back: "git pull first (to integrate their commits), fix any conflicts, then git push again." },
            ] },
            { type: "callout", variant: "info", text: "GitHub dropped password authentication for Git over HTTPS. Use SSH keys (the `git@github.com:...` URLs) or a Personal Access Token (the `https://...` URLs). SSH keys, set up once, are the smoothest." },
            { type: "callout", variant: "warn", text: "Pushed a secret (API key, password) by accident? Rotating or revoking the secret is the real fix — once it's in history and on GitHub, assume it's compromised. Scrubbing it from history is extra cleanup, not a substitute." },
            { type: "quiz", question: "`git push` is rejected because the remote has commits you don't have locally. What's the right move?", options: ["Force-push to overwrite them", "Run git pull, integrate the changes, then push again", "Delete the remote and re-add it", "Run git init again"], answer: 1, explanation: "Pull their commits first so your branch includes them, resolve any merge conflicts, then push. Force-pushing would throw away their work." },
          ],
        },
      ],
    },
    {
      slug: "shell-and-everyday-git",
      title: "Shell Power & Everyday Git",
      summary: "Compose commands with pipes, search files fast, and use Git's everyday undo & inspection tools.",
      level: "Intermediate",
      lessons: [
        {
          slug: "shell-power",
          title: "Shell Power: Pipes, grep/find/sed, PATH & Scripts",
          summary: "Compose tiny commands into mighty ones, then save the recipe.",
          minutes: 13,
          level: "Intermediate",
          body: [
            { type: "p", text: "Every Unix command does one small thing. The shell makes them powerful by composing them — the output of one becomes the input of the next." },
            { type: "h", text: "Pipes & redirection" },
            { type: "code", lang: "bash", code: `# pipe (|) — feed output to next command
ls -la | grep ".log"                # list files, then keep only those with .log

# > redirects stdout to a file (overwrites); >> appends
echo "hello" > out.txt
echo "again" >> out.txt

# 2>&1 merges stderr into stdout (so you can pipe both)
make build 2>&1 | tee build.log` },
            { type: "h", text: "grep, find, sed — the search trio" },
            { type: "code", lang: "bash", code: `grep -rn "TODO" src                   # find every "TODO" in src/ (recursive, with line numbers)
find . -name "*.test.ts" -not -path "*/node_modules/*"
sed -i 's/oldName/newName/g' file.ts  # in-place find/replace` },
            { type: "p", text: "`grep` searches CONTENTS; `find` searches the filesystem; `sed` rewrites text. They show up in shell scripts and 10-second debugging sessions alike." },
            { type: "h", text: "Environment variables & PATH" },
            { type: "code", lang: "bash", code: `echo $PATH                            # the colon-separated list of folders the shell searches for commands
export EDITOR=code                    # set a variable for this session
which node                            # show which executable is being picked up

# Persist by adding to ~/.bashrc or ~/.zshrc:
export PATH="$HOME/.local/bin:$PATH"` },
            { type: "h", text: "Aliases & tiny scripts" },
            { type: "code", lang: "bash", code: `# In ~/.bashrc / ~/.zshrc
alias gs='git status'
alias gco='git checkout'
alias serve='python3 -m http.server 8000'

# A reusable script (~/bin/clean-branches.sh)
#!/usr/bin/env bash
set -euo pipefail                     # exit on error, undefined vars, pipeline failures
git branch --merged main | grep -v main | xargs -r git branch -d` },
            { type: "callout", variant: "tip", text: "`set -euo pipefail` at the top of any shell script you write — it turns silent failures into loud ones. Without it, a typo'd command in a script can succeed-and-do-nothing." },
            { type: "quiz", question: "What does `ls -la | grep \".log\"` do?", options: ["Lists log files only", "Runs `ls -la`, then PIPES its output to `grep`, which keeps only lines containing \".log\"", "Searches log files for ls output", "Renames log files"], answer: 1, explanation: "The pipe `|` connects two commands so that the first's stdout becomes the second's stdin. `ls -la` lists everything; `grep \".log\"` filters that listing. Two simple tools, one composed result." },
          ],
        },
        {
          slug: "everyday-git",
          title: "Everyday Git: diff, Undo, Stash & .gitignore",
          summary: "What changed, how to undo, and how not to commit junk.",
          minutes: 12,
          level: "Intermediate",
          body: [
            { type: "p", text: "Past `add` and `commit`, four commands carry your day: `diff` to see what changed, the undo trio (`restore`/`reset`/`revert`) to fix mistakes, `stash` to set aside work-in-progress, and `.gitignore` to keep junk out of history." },
            { type: "h", text: "git diff & git show" },
            { type: "code", lang: "bash", code: `git diff                              # what's changed but not yet staged
git diff --staged                     # what's staged (about to be committed)
git diff main..feature                # what feature has that main doesn't
git show HEAD                         # last commit: message + diff
git show abc1234 -- src/file.ts       # one commit's changes to one file` },
            { type: "h", text: "Undo: restore, reset, revert" },
            { type: "flip", title: "Which undo? Tap to reveal", cards: [
              { front: "I edited a file and want it back to the last commit (discard local edits).", back: "git restore file.ts  — wipes the working-copy changes for that file." },
              { front: "I `git add`ed something I didn't mean to. Unstage it (keep the edits).", back: "git restore --staged file.ts" },
              { front: "I want to throw away the last commit on this branch (keep the changes as edits).", back: "git reset --soft HEAD~1   (use --mixed to also unstage; --hard to delete the changes entirely)" },
              { front: "The bad commit is already PUSHED. How do I undo without rewriting history?", back: "git revert <sha>  — creates a NEW commit that inverts the change. Safe for shared branches." },
            ] },
            { type: "callout", variant: "warn", text: "`git reset --hard` and `git push --force` are the two ways to actually destroy work. Use them only on YOUR local branches, never on shared ones." },
            { type: "h", text: "Stash: pause work without committing" },
            { type: "code", lang: "bash", code: `git stash                              # save WIP, return to a clean working dir
git stash pop                          # bring it back (and remove from stash)
git stash list                         # see all stashes
git stash branch fix-thing             # turn a stash into a new branch` },
            { type: "h", text: ".gitignore — patterns you'll always want" },
            { type: "code", lang: "bash", code: `# .gitignore
node_modules/
.env
.env.local
dist/
.next/
.DS_Store
*.log
.vscode/
!.vscode/settings.shared.json   # NEGATION — keep this one even though .vscode/ is ignored` },
            { type: "quiz", question: "You committed your `.env` file by accident a few commits ago and pushed it. What's the FIRST thing you should do?", options: ["git revert that commit", "Rotate / revoke the secrets in that file immediately — once pushed, assume they're compromised. THEN clean up history.", "Force-push to overwrite", "Delete the GitHub repo"], answer: 1, explanation: "Cleaning history doesn't unbreak a leaked secret — anyone watching the repo or fork already has it. Rotate the credentials first; scrubbing history is just hygiene afterwards." },
          ],
        },
      ],
    },
    {
      slug: "branching-and-collaboration",
      title: "Branching, History & Collaboration",
      summary: "Merge vs rebase, conflicts, history-rewriting, and the PR workflow.",
      level: "Advanced",
      lessons: [
        {
          slug: "branching-and-history",
          title: "Branching & History: Merge vs Rebase, Conflicts, Cherry-Pick, Tags",
          summary: "Pick the right way to integrate work, resolve conflicts, and ship versioned releases.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "Once more than one branch exists, integration choices show up: merge or rebase, what to do when both sides changed the same line, and how to mark a release." },
            { type: "h", text: "Merge vs rebase" },
            { type: "list", items: [
              "`git merge feature` — keeps both histories and creates a new merge commit. History shows what actually happened (the branchiness). Default for sharing/PR merges.",
              "`git rebase main` — replays your branch's commits ON TOP of main, producing a linear history. Best for personal branches BEFORE pushing — they read cleaner.",
              "Golden rule: don't rebase shared branches. Once someone else has pulled, rewriting their history breaks them.",
            ] },
            { type: "code", lang: "bash", code: `# Before a PR — tidy up your branch
git fetch origin
git rebase origin/main                # replay your commits on the latest main
# fix any conflicts, then:
git push --force-with-lease           # safe-ish force push (rejects if remote moved)` },
            { type: "h", text: "Resolving conflicts" },
            { type: "code", lang: "text", code: `<<<<<<< HEAD
const port = 3000;
=======
const port = process.env.PORT ?? 3000;
>>>>>>> origin/main` },
            { type: "list", items: [
              "When Git can't auto-merge, it marks conflicts inline like above. Edit the file to the version you want and delete the markers.",
              "Stage with `git add file.ts`, then `git rebase --continue` (or `git merge --continue`).",
              "Bail out: `git rebase --abort` / `git merge --abort` returns you to before.",
              "Editor integration (VS Code, etc.) shows side-by-side 'accept current / incoming / both' buttons — much friendlier.",
            ] },
            { type: "h", text: "Cherry-pick & interactive rebase" },
            { type: "code", lang: "bash", code: `git cherry-pick abc1234           # apply one commit from elsewhere onto current branch
git rebase -i HEAD~5              # interactively reorder / squash / reword the last 5 commits` },
            { type: "p", text: "Interactive rebase is how you turn a string of 'wip', 'fix typo', 'oops' into the two clean commits the PR deserves. Reword, squash, and reorder lines in the editor it opens." },
            { type: "h", text: "Tags & releases" },
            { type: "code", lang: "bash", code: `git tag -a v1.4.0 -m "Release v1.4.0"
git push origin v1.4.0                # tags don't go up with regular git push` },
            { type: "callout", variant: "tip", text: "On GitHub, a tag plus a release notes page is what most deploy automations watch. Pair with semantic versioning (MAJOR.MINOR.PATCH) and tools like changesets/release-please to automate the changelog." },
            { type: "quiz", question: "When should you reach for `rebase` over `merge`?", options: ["Always — it's the modern way", "On your OWN branch BEFORE you've pushed it (or shared it), to tidy up history before opening a PR. Don't rebase shared branches.", "Only when there are conflicts", "After every commit"], answer: 1, explanation: "Rebase is great for grooming your local branch — replaying onto a fresh main keeps history linear and clean. It's destructive to anyone who already pulled your old commits, so confine it to branches no one else is using." },
          ],
        },
        {
          slug: "collaboration",
          title: "Collaboration: Forks, PR Reviews, Protected Branches, Conventional Commits",
          summary: "The contract that makes a team's Git history readable and a deploy safe.",
          minutes: 12,
          level: "Advanced",
          body: [
            { type: "p", text: "Solo Git is forgiving; team Git is a contract. Four practices keep the contract sane: knowing forks, reviewing PRs well, protecting key branches, and writing useful commit messages." },
            { type: "h", text: "Forks & upstream remotes" },
            { type: "code", lang: "bash", code: `# You forked someone's repo on GitHub:
git clone git@github.com:you/their-repo.git
cd their-repo
git remote add upstream git@github.com:their-org/their-repo.git
git fetch upstream
git rebase upstream/main          # pull in changes from the original` },
            { type: "p", text: "A fork is your own copy on GitHub. `origin` is your fork; `upstream` is the original — adding it lets you keep your fork up to date." },
            { type: "h", text: "Pull request reviews — what to look for" },
            { type: "list", items: [
              "Does the change do what its title says, and nothing more? Scope creep is a red flag.",
              "Tests for new behaviour. If there isn't a test, ask why.",
              "Naming, error handling, edge cases, and whether the diff reads as 'one logical change'.",
              "Leave 'nits:' for style, 'q:' for genuine questions, 'blocker:' for things you'd request changes on.",
              "Approve when you'd be comfortable owning the change yourself.",
            ] },
            { type: "h", text: "Protected branches & CI checks" },
            { type: "code", lang: "yaml", code: `# .github/workflows/ci.yml — runs on every PR + push to main
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '24' }
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build` },
            { type: "p", text: "On GitHub: Settings → Branches → protect `main`. Require PRs, status checks (your CI), and 1+ approvals. Now broken or unreviewed code can't reach main." },
            { type: "h", text: "Conventional commits" },
            { type: "code", lang: "text", code: `feat(auth): add password reset email
fix(api): handle empty cart in checkout
chore: bump deps
docs(readme): clarify env-var setup
refactor(invoices): extract pricing helper

BREAKING CHANGE: rename /v1/users → /v2/users` },
            { type: "list", items: [
              "Prefix says WHAT KIND of change (`feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `perf`…).",
              "Tools (changesets, release-please, semantic-release) read these to bump versions and generate changelogs automatically.",
              "Even without tooling, the prefix makes `git log` much easier to scan.",
            ] },
            { type: "callout", variant: "tip", text: "PR descriptions are documentation. Future-you will read the PR that introduced this code far more often than the inline comments — explain WHY, not just what, and link the issue/ticket." },
            { type: "quiz", question: "Why are conventional commits worth the small extra discipline?", options: ["They make commits shorter", "The structured prefix lets tools auto-bump versions and generate changelogs — and `git log` becomes scannable as a project history", "GitHub requires them", "They prevent merge conflicts"], answer: 1, explanation: "The prefix encodes the KIND of change. Automation can decide on a patch/minor/major bump and produce a changelog from your history, and humans get a readable log they can grep through." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* Browser DevTools                                                        */
/* ----------------------------------------------------------------------- */

const browserDevtools: Track = {
  slug: "browser-devtools",
  title: "Browser DevTools",
  short: "DevTools",
  tagline: "The debugger, inspector, and network spy built into your browser.",
  description:
    "Every browser ships with a full set of developer tools — and most beginners barely touch them. This track shows you how to inspect and tweak any page, debug JavaScript without guessing, watch the network traffic between your app and its API, and check how a layout behaves on a phone.",
  emoji: "🔍",
  gradient: "from-amber-500 to-orange-600",
  level: "Beginner",
  hours: 4,
  category: "supporting",
  prerequisites: [],
  modules: [
    {
      slug: "debug-like-the-browser",
      title: "Debug Like the Browser Does",
      summary: "Elements, Console, Network, and responsive mode — the four panels you'll live in.",
      lessons: [
        {
          slug: "the-elements-panel",
          title: "Inspecting the Page: the Elements Panel",
          summary: "See and edit the live HTML and CSS of any page in real time.",
          minutes: 10,
          body: [
            { type: "p", text: "Open DevTools with F12, Ctrl+Shift+I (Cmd+Option+I on Mac), or by right-clicking anything on a page and choosing Inspect. A panel opens, usually docked to the side or bottom. The first tab, Elements (called Inspector in Firefox), shows the live DOM — the browser's current model of the page, which can differ from the original HTML once JavaScript has run." },
            { type: "h", text: "What you can do here" },
            { type: "list", items: [
              "Hover over a node in the tree — the matching part of the page highlights, with its size and spacing overlaid.",
              "Double-click text or an attribute to edit it live. Press Enter and the page updates instantly (refresh to undo — these edits aren't saved).",
              "The Styles pane (on the right) lists every CSS rule hitting the selected element, most specific first. Crossed-out rules lost the cascade.",
              "Toggle a property with its checkbox, or click the value to type a new one. Add a new declaration by clicking in an empty rule.",
              "The Computed tab shows the final resolved values, plus the box-model diagram (content / padding / border / margin) you can click into.",
            ] },
            { type: "flip", title: "Name that panel — tap to reveal", cards: [
              { front: "I want to see the page's HTML structure right now.", back: "Elements (Chrome / Edge) — called Inspector in Firefox." },
              { front: "I want to know why this div has 16px of space on top.", back: "Elements → select the div → look at the Styles pane (find the margin rule) and the Computed box-model diagram." },
              { front: "I want to test a color change without touching my files.", back: "Elements → Styles → click the color value and edit it. It's live, and gone on refresh." },
              { front: "I want to grab the exact CSS selector for an element.", back: "Right-click the node in the Elements tree → Copy → Copy selector." },
            ] },
            { type: "callout", variant: "tip", text: "The fastest debugging move there is: right-click the thing that looks wrong → Inspect. DevTools opens with that exact element already selected." },
            { type: "callout", variant: "info", text: "Edits in DevTools are temporary and local to your browser — perfect for experimenting, useless for saving. Once you've found the fix, make it in your real source files." },
            { type: "quiz", question: "You change an element's background color in the Styles pane and reload the page. What happens?", options: ["The change is saved to your CSS file", "The change persists until you clear it", "The change is gone — DevTools edits don't survive a reload", "The browser asks if you want to keep it"], answer: 2, explanation: "DevTools edits are a live sandbox in the browser only. Reloading reloads your real, unchanged files." },
          ],
        },
        {
          slug: "console-and-debugging-js",
          level: "Intermediate",
          title: "The Console & Debugging JavaScript",
          summary: "console.log, reading errors, and pausing code with breakpoints.",
          minutes: 12,
          body: [
            { type: "p", text: "The Console tab is two things at once: a place where your page's JavaScript prints messages and errors, and a live REPL where you can type JavaScript and run it against the current page." },
            { type: "h", text: "console.log and friends" },
            { type: "code", lang: "javascript", code: `console.log("user:", user);       // general output
console.table(users);              // arrays/objects as a table
console.warn("low on stock");      // yellow, with a warning icon
console.error("payment failed");   // red, with a stack trace
console.log({ count });            // logs { count: 3 } — shows the name too` },
            { type: "p", text: "When something breaks, the Console shows the error message and a stack trace — the chain of function calls that led there. Read it top to bottom: the first line is what went wrong, the lines under it are where. Click the file:line link on the right to jump straight to the code." },
            { type: "try", label: "Predict it", lang: "javascript", prompt: `const items = ["a", "b", "c"];
for (let i = 0; i <= items.length; i++) {
  console.log(items[i].toUpperCase());
}`, question: "What gets logged, and what's the error?", reveal: "It logs A, B, C — then throws: TypeError: Cannot read properties of undefined (reading 'toUpperCase'). The loop uses `<=` instead of `<`, so on the last pass `i` is 3, `items[3]` is `undefined`, and `undefined.toUpperCase()` blows up. A classic off-by-one — and the stack trace points you right at that line." },
            { type: "h", text: "Breakpoints: stop guessing" },
            { type: "list", items: [
              "Open the Sources tab (Debugger in Firefox), find your file, and click a line number — that's a breakpoint.",
              "Reload or trigger the code. Execution freezes on that line before it runs.",
              "Now hover variables to see their values, or check the Scope pane. Type expressions in the Console — they run in that paused context.",
              "Step through: ▶ resume, ↷ step over (run this line), ↓ step into (go inside a function call), ↑ step out.",
              "Shortcut: drop a `debugger;` statement in your code — it acts as a breakpoint whenever DevTools is open.",
            ] },
            { type: "callout", variant: "tip", text: "`console.log` is fine, but a breakpoint shows you every variable at that moment without editing your code or guessing what to print. Reach for it the moment a quick `console.log` doesn't immediately reveal the problem." },
            { type: "quiz", question: "What does a breakpoint do?", options: ["Deletes the line of code", "Pauses execution at that line so you can inspect variables", "Logs the line to the console", "Marks the line as broken"], answer: 1, explanation: "It pauses the program right before that line runs, so you can examine the current state and step forward line by line." },
          ],
        },
        {
          slug: "network-and-responsive",
          level: "Intermediate",
          title: "Network Requests & Responsive Mode",
          summary: "Watch every request your app makes, and preview the page on a phone.",
          minutes: 11,
          body: [
            { type: "p", text: "The Network tab records every request the page makes — HTML, CSS, JS, images, fonts, and crucially the API calls (often labelled XHR/Fetch). It's the first place to look when 'the data isn't showing up'." },
            { type: "steps", title: "Diagnosing a failed API call", items: [
              { label: "Open Network, then reload", detail: "DevTools → Network tab → reload the page (or trigger the action). Requests stream in as a list. Use the Fetch/XHR filter to hide images and scripts." },
              { label: "Find the request and check its status", detail: "Click the request. 200 = OK. 401/403 = an auth problem. 404 = wrong URL. 400/422 = a bad request body. 500 = the server errored. The status alone usually tells you which side the bug is on." },
              { label: "Read the Headers tab", detail: "Confirm the request URL, the method (GET/POST…), and headers like `Authorization` and `Content-Type`. A surprising number of bugs are just 'I called the wrong URL' or 'I forgot the auth header'." },
              { label: "Check Payload and Response", detail: "Payload (or Request) shows what you sent. Response shows what came back — the raw body, often JSON. Compare them to what you expected." },
              { label: "Look at Timing if it's slow", detail: "The Timing tab breaks down where the time went — waiting on the server, downloading, queued. Switch the throttling dropdown to 'Slow 3G' to feel what a mobile user feels." },
            ] },
            { type: "h", text: "Responsive / device mode" },
            { type: "list", items: [
              "Click the phone/tablet icon in the DevTools toolbar (Ctrl+Shift+M / Cmd+Shift+M) to toggle device mode.",
              "Pick a device preset or drag the edges to any size — your media queries and layout respond live.",
              "You can throttle the network and CPU here too, to simulate a mid-range phone.",
              "It's a great approximation, not a substitute: test on a real device before you ship something important.",
            ] },
            { type: "callout", variant: "info", text: "By default the Network log clears on every page load. Tick 'Preserve log' to keep entries across reloads and redirects — essential for debugging logins and form submits that navigate away." },
            { type: "quiz", question: "Your app shows no data. The Network tab shows the API request returned 401. Where's the bug most likely?", options: ["The server is down", "The request is missing or sending a bad auth token", "The URL is wrong", "The response JSON is malformed"], answer: 1, explanation: "401 Unauthorized means the server didn't accept your credentials — usually a missing, expired, or malformed auth token on the request. (404 would mean the wrong URL; 500 would mean a server crash.)" },
          ],
        },
      ],
    },
    {
      slug: "performance-and-storage",
      title: "Performance & Storage in DevTools",
      summary: "Lighthouse, the Performance panel, Core Web Vitals, and the Application tab.",
      level: "Intermediate",
      lessons: [
        {
          slug: "performance-and-vitals",
          title: "Performance: Lighthouse, the Profiler & Core Web Vitals",
          summary: "Audit a page, read a flame chart, and chase the three numbers Google watches.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "Two questions get most performance work done: 'How bad is it overall?' and 'What's actually slow?'. Lighthouse answers the first; the Performance panel answers the second." },
            { type: "h", text: "Lighthouse: a snapshot audit" },
            { type: "list", items: [
              "DevTools → Lighthouse → Analyze page load. Pick Mobile, Slow 3G, navigation.",
              "You get scores (Performance, A11y, Best Practices, SEO) and concrete suggestions — defer unused JS, optimise images, font-display, etc.",
              "Run it on the production build, not dev — dev bundles are intentionally bigger.",
            ] },
            { type: "h", text: "The Performance panel" },
            { type: "p", text: "Record while interacting with the page, then read the flame chart: each bar is a frame; each colored block is a JavaScript call, layout, paint, or composite. The 'long tasks' (>50ms) are the bumps users feel." },
            { type: "code", lang: "javascript", code: `// Mark sections of your own code so they appear in the Performance trace
performance.mark("filter:start");
const filtered = bigList.filter(predicate);
performance.mark("filter:end");
performance.measure("filter", "filter:start", "filter:end");` },
            { type: "h", text: "Core Web Vitals — the three numbers" },
            { type: "flip", title: "Tap each metric", cards: [
              { front: "LCP — Largest Contentful Paint", back: "Time until the BIGGEST thing on the page (usually a hero image or H1) renders. Goal: <2.5s. Fixes: faster server, smaller hero image, preload critical assets, eliminate render-blocking JS/CSS." },
              { front: "CLS — Cumulative Layout Shift", back: "How much stuff jumps around as the page loads. Goal: <0.1. Fixes: reserve space for images (width/height), reserve space for ads/embeds, avoid inserting content above existing content." },
              { front: "INP — Interaction to Next Paint", back: "Worst delay between an interaction (click/key) and the next visible response. Goal: <200ms. Fixes: break up long JS tasks, defer non-critical work, use `requestIdleCallback`, virtualize big lists." },
              { front: "Where do they show?", back: "Lighthouse, the Performance Insights panel, and field data via the web-vitals npm package (sent to your analytics/Vercel Speed Insights/etc.)." },
            ] },
            { type: "h", text: "Coverage — find unused CSS & JS" },
            { type: "p", text: "Open Coverage (⋮ → More tools → Coverage), reload the page, and see exactly which bytes of each file ran. Big red bars = candidates for code-splitting, lazy-loading, or simple deletion." },
            { type: "callout", variant: "tip", text: "Lighthouse is for the audit; the Performance panel is for the investigation; web-vitals + your analytics is for the FIELD data that actually matters. Lab scores can be green while real users see red." },
            { type: "quiz", question: "Cumulative Layout Shift (CLS) is high. What's the most likely culprit?", options: ["Slow JavaScript", "Images and embeds without reserved space causing content to jump as they load", "Too many fonts", "Slow server response"], answer: 1, explanation: "CLS measures layout jumping. Setting `width`/`height` (or `aspect-ratio`) on images and reserving space for ads/embeds stops the page from yanking content around as assets arrive." },
          ],
        },
        {
          slug: "storage-and-state",
          title: "Storage & State: Cookies, localStorage, IndexedDB & Service Workers",
          summary: "Inspect and edit everything your site has saved in the user's browser.",
          minutes: 12,
          level: "Intermediate",
          body: [
            { type: "p", text: "DevTools' Application tab is the inventory of everything the site has stored locally — and the panel you reach for when 'I'm still logged in as the old user' or 'the cache is wrong'." },
            { type: "h", text: "Cookies" },
            { type: "list", items: [
              "Application → Cookies → your origin. Each cookie shows name, value, expires, HttpOnly, Secure, SameSite.",
              "An HttpOnly cookie can't be read by JS — that's a feature (XSS-resistance), not a bug.",
              "Right-click a cookie → Delete to log yourself out for testing.",
            ] },
            { type: "h", text: "localStorage, sessionStorage, IndexedDB" },
            { type: "flip", title: "Three storages — tap to compare", cards: [
              { front: "localStorage", back: "Synchronous key/value strings, ~5–10 MB per origin, persists until cleared. Great for tiny preferences (theme, last-visited). Readable by any script on the page — don't put secrets here." },
              { front: "sessionStorage", back: "Same API as localStorage, but cleared when the tab closes. Use for per-tab UI state (which step of a wizard)." },
              { front: "IndexedDB", back: "Async, transactional, structured storage — far bigger (hundreds of MB+). Use for offline-capable apps, large caches, structured data. Use a wrapper like idb-keyval or Dexie." },
              { front: "Cookies", back: "Tiny (~4 KB), auto-sent on every same-site request, server-controlled via Set-Cookie. The right home for session/auth tokens (HttpOnly + Secure + SameSite)." },
            ] },
            { type: "h", text: "Service workers & cache" },
            { type: "p", text: "A service worker is a script that sits between the page and the network — it can cache assets, intercept requests, and enable offline. Application → Service Workers shows running workers; you can 'Update' or 'Unregister' them (essential when debugging stale apps)." },
            { type: "h", text: "Inspecting JWTs in storage" },
            { type: "code", lang: "text", code: `eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1XzQyIiwiZXhwIjoxNzM...sig
└── header (base64) ──┘└──── payload (base64) ────┘└sig┘` },
            { type: "p", text: "Copy a token, paste it into jwt.io (or `JSON.parse(atob(token.split('.')[1]))` in Console) to read the claims. Reminder: JWTs are SIGNED, not encrypted — anyone with the token can read its claims." },
            { type: "callout", variant: "warn", text: "If a user's stuck or the app is acting strange: Application → Storage → Clear site data is the nuclear, useful option. It nukes cookies, localStorage, IndexedDB, service workers, and caches for the origin." },
            { type: "quiz", question: "An auth token in localStorage is more vulnerable than the same token in an HttpOnly cookie. Why?", options: ["localStorage is slower", "Any JavaScript on the page can read localStorage — one XSS bug and the token leaks. HttpOnly cookies are invisible to scripts.", "localStorage is encrypted but cookies aren't", "Cookies bypass HTTPS"], answer: 1, explanation: "localStorage is just `document`-accessible storage — an injected script can read everything. An HttpOnly cookie is sent on requests but unreadable from JS, which neutralizes most token-theft via XSS." },
          ],
        },
      ],
    },
    {
      slug: "advanced-debugging-and-a11y",
      title: "Advanced Debugging & Accessibility",
      summary: "Smarter breakpoints, source maps, the accessibility tree, and the Recorder panel.",
      level: "Advanced",
      lessons: [
        {
          slug: "advanced-debugging",
          title: "Advanced Debugging: Conditional Breakpoints, Source Maps & More",
          summary: "Stop guessing — pause only when it matters, and debug bundled code as if it were source.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "Once you're past `console.log`, the debugger has a handful of moves that pay back enormously: conditional breakpoints, logpoints, DOM/XHR breakpoints, blackboxing, and source maps." },
            { type: "h", text: "Conditional breakpoints & logpoints" },
            { type: "list", items: [
              "Right-click a line-number gutter → 'Add conditional breakpoint' → enter an expression like `id === \"u_42\"`. Only stops when true.",
              "'Add logpoint' instead — it prints a message (like a `console.log`) without stopping. Great when you can't modify the code (a third-party library, a sourcemapped bundle).",
              "Both are recipe-of-the-day moves once you know them.",
            ] },
            { type: "h", text: "DOM & XHR breakpoints" },
            { type: "list", items: [
              "Elements → right-click a node → Break on → subtree modifications / attribute modifications / removal. Now any code that changes that element pauses there.",
              "Sources → XHR/fetch Breakpoints → 'Any XHR' or a URL substring. Pause exactly where the request is issued, with the call stack to prove who did it.",
              "Worth it when 'something changes this and I can't find it' is your problem.",
            ] },
            { type: "h", text: "Blackbox library code" },
            { type: "p", text: "Stepping through code keeps dropping you into React/Lodash/whatever? Settings → Ignore List → add the patterns (e.g. `/node_modules/`, `/react-dom/`). The debugger now steps right past them and stays in your own code." },
            { type: "h", text: "Source maps: debug bundled code as the original" },
            { type: "code", lang: "javascript", code: `// In your bundler (Vite, webpack, esbuild, tsc), produce source maps:
// vite.config.ts
export default defineConfig({ build: { sourcemap: true } });` },
            { type: "p", text: "With source maps shipped (or hosted), DevTools shows your real TypeScript/JSX files in the Sources tab — set breakpoints there, see real variable names. Production sites usually publish source maps to error trackers (Sentry) but hide them from end users." },
            { type: "callout", variant: "tip", text: "Drop `debugger;` in your code in a pinch — it acts as a breakpoint whenever DevTools is open. Just don't ship it. ESLint's `no-debugger` rule catches strays in CI." },
            { type: "quiz", question: "You want to log a value every time a function runs, but you can't (or don't want to) modify the source. The right DevTools move is…", options: ["Add a regular breakpoint and keep hitting Resume", "Add a logpoint on that line — it logs to the console without pausing, no code change needed", "Use console.log somehow", "Restart the page repeatedly"], answer: 1, explanation: "Logpoints (right-click a line number → Add logpoint) are essentially 'inject a console.log without editing the file'. Perfect for tracing third-party code or quickly observing without rebuilding." },
          ],
        },
        {
          slug: "accessibility-and-more",
          title: "A11y Tree, Sensor Emulation, Network Overrides & Recorder",
          summary: "Inspect what assistive tech sees, simulate devices and networks, and record real flows.",
          minutes: 12,
          level: "Advanced",
          body: [
            { type: "p", text: "Four more DevTools panels worth knowing exist, each saving a category of bug from reaching users: accessibility, device emulation, network overrides, and the Recorder." },
            { type: "h", text: "The accessibility tree" },
            { type: "p", text: "Elements → Accessibility (or Issues tab) shows the page AS A SCREEN READER SEES IT — the role, accessible name, and computed properties for each node. If a button has no accessible name, this is where you find out." },
            { type: "list", items: [
              "Contrast check is built into the color picker — it computes the ratio against the inherited background.",
              "The Issues tab flags ARIA misuse, low contrast, missing labels — a free a11y audit alongside Lighthouse.",
            ] },
            { type: "h", text: "Device & sensor emulation" },
            { type: "list", items: [
              "Toolbar → device toolbar (Ctrl+Shift+M / Cmd+Shift+M) — pick a device or set a custom size.",
              "Throttle the CPU (4×, 6× slowdown) and network (Slow 3G) to feel what a mid-range phone actually feels.",
              "Sensors panel — fake geolocation, device orientation, idle state. Great for testing 'find nearby' or background features without leaving your desk.",
            ] },
            { type: "h", text: "Network: mocking & overrides" },
            { type: "list", items: [
              "Network → right-click a request → Override content. The next time the page makes that request, your saved file is served instead — perfect for testing API edge cases.",
              "Throttling profiles let you simulate offline mid-flow to test reconnection logic.",
              "For more durable mocking, use MSW (Mock Service Worker) in your tests/dev, but Overrides are great for one-off 'what if the server returns this' debugging.",
            ] },
            { type: "h", text: "The Recorder panel" },
            { type: "p", text: "Recorder records a real user flow (click, type, navigate) as a script you can replay, measure, or export to Puppeteer/Playwright. Use it to capture a reproducible reproduction of a bug, or as a starting point for E2E tests." },
            { type: "callout", variant: "tip", text: "A surprisingly effective debugging move: record the buggy flow in Recorder, then replay it under different network/CPU throttling and device profiles. Bugs that only show up on slow phones become reproducible on your laptop." },
            { type: "quiz", question: "You're inspecting a custom icon-only button. Lighthouse complains about a missing accessible name. Where do you confirm what assistive tech sees?", options: ["Elements → Styles", "Elements → Accessibility (or the Issues tab) — it shows the role and computed accessible name, or the absence of one", "Network tab", "Console"], answer: 1, explanation: "The Accessibility view of an element shows the role, accessible name (often from `aria-label`, label-for, or visible text), and the ARIA properties — which is exactly what a screen reader announces. A blank name there is the smoking gun." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* APIs & HTTP                                                             */
/* ----------------------------------------------------------------------- */

const apisHttp: Track = {
  slug: "apis-http",
  title: "APIs & HTTP",
  short: "APIs & HTTP",
  tagline: "The language the frontend and backend use to talk.",
  description:
    "Every time a web app loads data, saves a form, or logs you in, it's making an HTTP request to an API. This track demystifies that conversation — what an API actually is, the methods and status codes that structure every request and response, JSON, headers, and how to call an API yourself with fetch().",
  emoji: "🌐",
  gradient: "from-sky-500 to-blue-600",
  level: "Beginner",
  hours: 5,
  category: "supporting",
  prerequisites: [],
  modules: [
    {
      slug: "frontend-talks-to-backend",
      title: "How the Frontend Talks to the Backend",
      summary: "APIs, the request/response cycle, methods, status codes, and fetch().",
      lessons: [
        {
          slug: "what-is-an-api",
          title: "What Is an API?",
          summary: "A contract between programs — the menu, not the kitchen.",
          minutes: 9,
          body: [
            { type: "p", text: "API stands for Application Programming Interface. Strip the jargon and it's a contract: a defined set of requests one program promises to understand, and the responses it promises to send back. A web API is one you reach over HTTP, at URLs." },
            { type: "h", text: "The restaurant analogy" },
            { type: "p", text: "You (the frontend) sit at a table. The kitchen (the backend, the database) does the real work but you never go in there. The waiter (the API) takes your order from the menu, carries it to the kitchen, and returns with a plate. You don't know or care how the kitchen is organized — you just know what's on the menu and what you'll get back." },
            { type: "list", items: [
              "Endpoint — one item on the menu: a URL like `https://api.example.com/users/42`.",
              "Request — your order: a method (GET, POST…), a URL, headers, and sometimes a body.",
              "Response — what comes back: a status code, headers, and usually a body of JSON.",
              "Client — whoever makes the request (a browser, a mobile app, another server, `curl`).",
              "Server — whoever answers it.",
            ] },
            { type: "h", text: "JSON: the format of the data" },
            { type: "p", text: "Almost every web API sends and receives JSON (JavaScript Object Notation) — a lightweight text format of key/value objects and arrays. It looks like a JavaScript object, with double-quoted keys:" },
            { type: "code", lang: "json", code: `{
  "id": 42,
  "name": "Ada Lovelace",
  "admin": false,
  "tags": ["math", "computing"],
  "address": { "city": "London" }
}` },
            { type: "flip", title: "API vocabulary — tap to reveal", cards: [
              { front: "Endpoint", back: "A single URL the API exposes, e.g. GET /products or POST /orders. The 'API' is the whole collection of its endpoints." },
              { front: "Request body", back: "Data you send up with a request (usually JSON). POST/PUT/PATCH use it to say what to create or change." },
              { front: "Response body", back: "Data the server sends back — usually JSON, sometimes HTML or a file. You read it to get the result." },
              { front: "REST API", back: "A common style: act on 'resources' via URLs + HTTP methods — GET /users (list), POST /users (create), GET /users/42 (read), DELETE /users/42 (delete)." },
            ] },
            { type: "callout", variant: "tip", text: "Try one right now: open https://api.github.com/users/torvalds in your browser. That's a GET request to a real API — what you see is the JSON response body." },
            { type: "quiz", question: "In the restaurant analogy for APIs, what plays the role of the API itself?", options: ["The kitchen", "The menu and the waiter", "The customer", "The food"], answer: 1, explanation: "The API is the defined interface — the menu (what you can ask for) plus the waiter (who carries the request and the response). The kitchen is the backend/database; you never touch it directly." },
          ],
          recap: [
            "An API = a defined set of endpoints (URLs) one program promises to handle.",
            "Every call has a method (GET, POST…), a URL, and sometimes a body; every response has a status code and (usually) a JSON body.",
            "JSON is just text shaped like a JS object — double-quoted keys, no trailing commas, no comments.",
          ],
        },
        {
          slug: "http-methods-and-status-codes",
          title: "HTTP Methods & Status Codes",
          summary: "The verbs that say what you want, and the numbers that say how it went.",
          minutes: 12,
          body: [
            { type: "p", text: "Every HTTP request has a method (also called a verb) that signals intent, and every response has a three-digit status code that summarizes the outcome. Learn these and most API behaviour becomes predictable." },
            { type: "h", text: "The methods" },
            { type: "flip", title: "HTTP methods — tap each one", cards: [
              { front: "GET /products", back: "Read data. Should never change anything on the server. Safe to repeat. Has no request body." },
              { front: "POST /products", back: "Create a new thing (or trigger an action). Sends a body. Repeating it usually creates duplicates." },
              { front: "PUT /products/42", back: "Replace the thing at this URL wholesale with the body you send. Repeating it is harmless (idempotent)." },
              { front: "PATCH /products/42", back: "Partially update — send only the fields you want to change." },
              { front: "DELETE /products/42", back: "Remove the thing at this URL." },
            ] },
            { type: "h", text: "The status code families" },
            { type: "list", items: [
              "2xx — Success. The request worked.",
              "3xx — Redirection. 'It's over here now' — follow the Location header.",
              "4xx — Client error. You messed up: bad URL, bad data, not allowed, not logged in. Fixing the request fixes it.",
              "5xx — Server error. The server messed up. Not your fault — retry, or go check the server logs.",
            ] },
            { type: "flip", title: "Common status codes — tap to reveal", cards: [
              { front: "200 OK", back: "Standard success for GET/PUT/PATCH/DELETE. Here's your data." },
              { front: "201 Created", back: "A POST succeeded and made a new resource. Often returns it, plus a Location header pointing to it." },
              { front: "204 No Content", back: "Success, but there's nothing to send back. Common after a DELETE." },
              { front: "301 / 302 Moved", back: "Permanent / temporary redirect — the client should go to the URL in the Location header." },
              { front: "400 Bad Request", back: "The server couldn't understand the request — malformed JSON, missing fields, wrong types." },
              { front: "401 Unauthorized", back: "You're not authenticated — missing or invalid credentials. (It really means 'unauthenticated'.)" },
              { front: "403 Forbidden", back: "You ARE authenticated, but you're not allowed to do this." },
              { front: "404 Not Found", back: "No resource at this URL. Usually a typo in the path, or the thing was deleted." },
              { front: "409 Conflict", back: "The request clashes with current state — e.g. that email is already registered." },
              { front: "422 Unprocessable Entity", back: "The JSON parsed fine but failed validation — e.g. the password is too short." },
              { front: "429 Too Many Requests", back: "Rate limited. Slow down; check the Retry-After header." },
              { front: "500 Internal Server Error", back: "The server threw an unhandled error. Generic 'something broke on our end'." },
              { front: "503 Service Unavailable", back: "Server temporarily down or overloaded (a deploy, maintenance, a traffic spike). Retry later." },
            ] },
            { type: "try", label: "Predict it", lang: "http", prompt: `POST /api/signup
{ "email": "ada@example.com" }

(the server requires email AND password)
What status code comes back?`, question: "200, 201, a 4xx, or 500?", reveal: "A 4xx — most likely 400 Bad Request or 422 Unprocessable Entity. The request reached the server fine, but it's missing a required field, which is the client's mistake. It's not 201 (nothing was created), not 200, and not 500 (the server didn't crash — it correctly rejected bad input)." },
            { type: "callout", variant: "info", text: "Rule of thumb: 4xx means 'fix your request', 5xx means 'the server has a bug or is down'. If you see a 5xx, stop tweaking your fetch call and go look at the backend." },
            { type: "quiz", question: "An API returns 403 Forbidden. What does that tell you?", options: ["The URL doesn't exist", "You're logged in, but not allowed to perform this action", "You're not logged in at all", "The server crashed"], answer: 1, explanation: "403 means the server knows who you are (you're authenticated) but you lack permission. 401 would mean you're not authenticated; 404 would mean the URL doesn't exist; 500 would mean a server crash." },
          ],
        },
        {
          slug: "calling-an-api-with-fetch",
          level: "Intermediate",
          title: "Calling an API with fetch()",
          summary: "Make GET and POST requests from JavaScript, handle JSON, and catch errors.",
          minutes: 13,
          body: [
            { type: "p", text: "`fetch()` is the built-in browser function for making HTTP requests. It returns a Promise that resolves to a Response object — and `await` makes that pleasant to work with." },
            { type: "h", text: "A GET request" },
            { type: "code", lang: "javascript", code: `async function getUser(id) {
  const res = await fetch(\`https://api.example.com/users/\${id}\`);

  if (!res.ok) {                       // res.ok is true for status 200–299
    throw new Error(\`Request failed: \${res.status}\`);
  }

  const user = await res.json();       // parse the JSON body
  return user;
}

const me = await getUser(42);
console.log(me.name);` },
            { type: "callout", variant: "warn", text: "fetch() only rejects on a network-level failure (offline, DNS, CORS). A 404 or 500 still resolves successfully — so you MUST check `res.ok` (or `res.status`) yourself. Forgetting this is the #1 fetch bug." },
            { type: "h", text: "A POST request with a JSON body" },
            { type: "code", lang: "javascript", code: `async function createPost(data) {
  const res = await fetch("https://api.example.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",   // 'my body is JSON'
      "Authorization": \`Bearer \${token}\`,    // who I am
    },
    body: JSON.stringify(data),               // object → JSON string
  });

  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

await createPost({ title: "Hello", body: "First post!" });` },
            { type: "list", items: [
              "`method` defaults to GET; set it for anything else.",
              "`headers` is a plain object. `Content-Type: application/json` tells the server how to read your body; `Authorization: Bearer <token>` is the usual way to send credentials.",
              "`body` must be a string — use `JSON.stringify(...)` on objects. (For file uploads you'd send a `FormData` instead, and skip the Content-Type header.)",
              "Query parameters go in the URL: `/search?q=react&page=2`. The `URL` and `URLSearchParams` objects help build them safely.",
            ] },
            { type: "try", label: "Spot the bug", lang: "javascript", prompt: `const res = await fetch("/api/todos");
const todos = res.json();
todos.forEach(t => console.log(t.title));`, question: "Why does `todos.forEach` throw 'todos.forEach is not a function'?", reveal: "`res.json()` returns a Promise, not the data — and it was never awaited. So `todos` is a Promise object, which has no `.forEach`. Fix: `const todos = await res.json();` (and ideally check `res.ok` first)." },
            { type: "callout", variant: "info", text: "A CORS error in the console ('blocked by CORS policy') is the browser enforcing that an API on a different origin must opt in by sending an `Access-Control-Allow-Origin` header. That's the server's job — you can't fix it from the frontend." },
            { type: "quiz", question: "You `await fetch(url)` and the server responds 500. What does the returned Promise do?", options: ["It rejects, so the await throws", "It resolves with a Response where res.ok is false", "It resolves with res.ok true", "fetch retries automatically"], answer: 1, explanation: "fetch only rejects on network-level failures. A 500 is a successful HTTP exchange as far as fetch is concerned — you get a Response with `ok: false` and `status: 500`, and it's on you to check and handle it." },
          ],
        },
      ],
    },
    {
      slug: "rest-and-api-security",
      title: "REST in Depth & API Security",
      summary: "Design URLs that scale, paginate sanely, and lock the API down.",
      level: "Intermediate",
      lessons: [
        {
          slug: "rest-in-depth",
          title: "REST in Depth: Resources, Pagination, Versioning & Idempotency",
          summary: "URL design, list endpoints that scale, versioning strategy, and safe retries.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "REST works best when its conventions are consistent — across your endpoints, and across the JSON they return. A few patterns make APIs predictable to consume, and easier to evolve." },
            { type: "h", text: "Resource modelling & URL design" },
            { type: "list", items: [
              "Nouns, not verbs: `/orders`, not `/getOrders` or `/createOrder`.",
              "Plural collections, single resources by id: `/orders` (the list), `/orders/42` (one).",
              "Nest only when one truly belongs to another: `/users/42/orders` is fine; deeper nesting (`/users/42/orders/7/items/3`) is a smell.",
              "Use query params for filters and options: `/orders?status=paid&limit=20`.",
              "Use snake_case OR camelCase for JSON — and stick with ONE. Inconsistency is the real bug.",
            ] },
            { type: "h", text: "Pagination, filtering, sorting" },
            { type: "code", lang: "http", code: `GET /posts?status=published&author_id=42&sort=-created_at&limit=20&cursor=eyJ...

200 OK
{
  "items": [ ...20 posts... ],
  "next_cursor": "eyJpZCI6NTQzMjF9",       // null when there are no more
  "total": 1437                              // optional; expensive on huge tables
}` },
            { type: "p", text: "Cursor-based (`next_cursor`) is the safer default; offset (`?page=10`) is fine until it isn't. Always cap `limit` server-side." },
            { type: "h", text: "Versioning" },
            { type: "list", items: [
              "URL prefix: `/v1/users`, `/v2/users`. Visible, no ambiguity. The pragmatic default.",
              "Header-based: `Accept: application/vnd.example.v2+json`. Cleaner URLs, harder to test in a browser.",
              "Many teams skip explicit versions and use ADDITIVE evolution: new fields are fine; renaming or removing requires a new version.",
            ] },
            { type: "h", text: "Idempotency & retries" },
            { type: "code", lang: "http", code: `POST /payments
Idempotency-Key: 0193b5a9-...

# A network hiccup → the client retries with the SAME key.
# Server: if a payment with that key already exists, return its existing result.
# No duplicate charges.` },
            { type: "p", text: "GET/PUT/DELETE are naturally idempotent (repeating doesn't change the world more than once). POST isn't — but an `Idempotency-Key` header (Stripe pioneered the pattern) lets clients retry safely. For anything money-shaped, you want this." },
            { type: "callout", variant: "tip", text: "Status codes are part of your API contract. Return 200 for read, 201 for create, 204 for delete-with-no-body, 400/422 for malformed input, 401 for unauthenticated, 403 for forbidden, 404 for missing, 409 for conflict. Predictable = easier to consume." },
            { type: "quiz", question: "What does an `Idempotency-Key` header solve?", options: ["Authentication", "Network retries causing duplicate side-effects on POST — the server treats two requests with the same key as one", "Faster API responses", "Rate limiting"], answer: 1, explanation: "When a client retries after a flaky network, you don't want the operation to happen twice. With an Idempotency-Key, the server records the first result keyed by that header and returns the same result on any retry — exactly once, semantically." },
          ],
        },
        {
          slug: "api-auth-and-security",
          title: "API Auth & Security: Tokens, OAuth, CORS, Rate Limiting",
          summary: "Bearer tokens, OAuth 2.0 in one breath, CORS that's strict, and a rate limit that actually limits.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "Five concerns cover most API security work: how clients prove who they are, where third-party logins fit (OAuth), why browsers care about origins (CORS), how to slow attackers down, and how to reject bad input." },
            { type: "h", text: "Bearer tokens & API keys" },
            { type: "code", lang: "http", code: `GET /me
Authorization: Bearer eyJhbGciOi...                    # short-lived user token (JWT/session)

GET /v1/charges
Authorization: Bearer sk_live_...                      # long-lived server-to-server API key` },
            { type: "list", items: [
              "User tokens (JWT or session): short-lived, refreshed via a refresh token or re-login.",
              "API keys: long-lived secrets for server-to-server. Scope them; let users rotate them; never put them in client code.",
              "Both go in `Authorization: Bearer <token>`. Don't invent a custom header just to feel different.",
            ] },
            { type: "h", text: "OAuth 2.0 — one paragraph" },
            { type: "p", text: "OAuth lets your app act on a user's behalf at ANOTHER service (Google, GitHub) without seeing their password. The Authorization Code flow with PKCE is the modern default for public clients (SPAs, mobile). The user logs in there, your server gets a code, exchanges it for tokens, and stores them. Done well by libraries (Auth.js, Auth0, Clerk) — done painfully by hand." },
            { type: "h", text: "CORS: a browser concern, not a server-to-server one" },
            { type: "code", lang: "http", code: `# Browser asks the server: can this origin call this endpoint?
OPTIONS /v1/items
Origin: https://app.example.com

# Server's preflight response — explicit allowlist
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, DELETE
Access-Control-Allow-Headers: Authorization, Content-Type
Access-Control-Allow-Credentials: true   # if you use cookies` },
            { type: "p", text: "CORS errors are the BROWSER refusing to let your page read the response, not the server refusing the request. Fix on the server by allowlisting origins precisely — never `*` if cookies are involved." },
            { type: "h", text: "Rate limiting & input validation" },
            { type: "code", lang: "javascript", code: `import rateLimit from "express-rate-limit";

// 100 req / minute / IP, with informative headers
app.use("/api", rateLimit({
  windowMs: 60_000,
  max: 100,
  standardHeaders: true,
  message: { error: "Too many requests, slow down." },
}));` },
            { type: "callout", variant: "warn", text: "Rate-limit by user/api-key when you can, not just by IP — corporate NATs and mobile carriers put thousands of users behind one address. Validate every input with Zod / Joi / Valibot at the boundary; reject early with 422 and a clear error." },
            { type: "quiz", question: "Your frontend at https://app.example.com calls https://api.example.com and the browser logs a CORS error. Where do you fix it?", options: ["The browser must be misconfigured", "On the SERVER — add Access-Control-Allow-Origin: https://app.example.com (and matching methods/headers) for that route", "On the frontend with a try/catch", "By using a different fetch library"], answer: 1, explanation: "CORS is the server's job — it sends headers telling the browser which origins can read its responses. You allowlist explicitly; the frontend can't override what the browser enforces." },
          ],
        },
      ],
    },
    {
      slug: "beyond-rest-and-tooling",
      title: "Beyond REST & API Tooling",
      summary: "GraphQL, WebSockets/SSE, webhooks, gRPC, and the day-to-day tools around APIs.",
      level: "Advanced",
      lessons: [
        {
          slug: "beyond-rest",
          title: "Beyond REST: GraphQL, WebSockets, Webhooks & gRPC",
          summary: "Four shapes of API beyond REST, and when each one actually pays off.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "REST is the default and usually right. Four alternatives show up enough to know when to pick them: GraphQL, WebSockets, server-sent events, webhooks, and gRPC." },
            { type: "h", text: "GraphQL — clients ask for exactly the shape they want" },
            { type: "code", lang: "graphql", code: `query {
  post(id: "42") {
    title
    author { name }
    comments(first: 3) { body author { name } }
  }
}` },
            { type: "list", items: [
              "One endpoint (`/graphql`), one schema, typed queries. Clients fetch ONLY the fields they need — no over-fetching.",
              "Trades simplicity at the boundary for complexity in caching, auth, and rate limits.",
              "Best fit: many clients (web + mobile + partner), heterogenous data needs. Worst fit: a single CRUD frontend talking to a single backend — REST is simpler.",
            ] },
            { type: "h", text: "WebSockets & Server-Sent Events" },
            { type: "list", items: [
              "WebSocket — bi-directional, long-lived TCP-like connection. Use for chat, live cursors, multiplayer.",
              "SSE — server → client only, over plain HTTP, auto-reconnect built in. Use for live tickers, notifications, AI streaming responses.",
              "Don't reach for WebSockets when SSE or smart polling works — it's heavier to scale and harder to operate.",
            ] },
            { type: "h", text: "Webhooks — the API CALLING YOU" },
            { type: "code", lang: "http", code: `# Stripe sends to your registered webhook URL:
POST https://api.example.com/webhooks/stripe
Stripe-Signature: t=1715553600,v1=8a9...
Content-Type: application/json

{ "id": "evt_...", "type": "payment_intent.succeeded", "data": { ... } }` },
            { type: "list", items: [
              "VERIFY the signature header before trusting the payload — anyone can hit your URL.",
              "Return 2xx fast; do the real work in a queue. Most providers retry on non-2xx, which doubles your load if you're slow.",
              "Use unique event ids to dedupe — providers can deliver the same event more than once.",
            ] },
            { type: "h", text: "gRPC & RPC styles" },
            { type: "p", text: "gRPC is binary, HTTP/2, schema-first via Protobuf. Faster on the wire and natively bi-directional, but a pain to debug from a browser. Sweet spot: service-to-service inside your infra. For browser clients, REST or GraphQL still wins on ergonomics; gRPC-Web bridges if you must." },
            { type: "callout", variant: "tip", text: "Default to REST unless one of these explicitly fits: many frontends asking for varied shapes (GraphQL), real-time bidirectional (WebSocket), one-way push (SSE), or third-party integration (webhooks). Picking right is more important than picking 'modern.'" },
            { type: "quiz", question: "You need to stream tokens from an LLM endpoint to a chat UI as they're generated. The simplest fit is…", options: ["WebSocket — it's real-time", "Server-Sent Events — it's one-way (server → client), works over plain HTTP, and has auto-reconnect", "gRPC", "Webhooks"], answer: 1, explanation: "The flow is one-way (server → client) and HTTP-friendly — perfect for SSE. WebSockets work but are bi-directional and heavier to operate; SSE is what most LLM streaming APIs actually use." },
          ],
        },
        {
          slug: "api-tooling",
          title: "API Tooling: OpenAPI, curl/Postman, ETags & Mocking",
          summary: "The everyday tools that turn 'I think the API does this' into 'I know it does'.",
          minutes: 12,
          level: "Advanced",
          body: [
            { type: "p", text: "Working with APIs gets easier when you treat them as products with docs, instruments, and reproducible probes." },
            { type: "h", text: "OpenAPI / Swagger" },
            { type: "code", lang: "yaml", code: `openapi: 3.1.0
info: { title: My API, version: 1.0.0 }
paths:
  /posts/{id}:
    get:
      summary: Get a post
      parameters:
        - in: path
          name: id
          required: true
          schema: { type: string }
      responses:
        "200": { content: { application/json: { schema: { $ref: "#/components/schemas/Post" } } } }
components:
  schemas:
    Post:
      type: object
      required: [id, title]
      properties:
        id: { type: string }
        title: { type: string }
        body: { type: string }` },
            { type: "list", items: [
              "OpenAPI describes your API as a YAML/JSON document — endpoints, params, schemas, examples.",
              "Tools generate API docs (Swagger UI / Stoplight), TypeScript/Python clients, and even server stubs from it.",
              "FastAPI / NestJS / many Go frameworks emit OpenAPI for free from your code. Cheap, huge payoff.",
            ] },
            { type: "h", text: "Postman / Insomnia / curl" },
            { type: "code", lang: "bash", code: `# A reproducible probe you can paste into a bug report
curl -X POST https://api.example.com/v1/posts \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{"title":"Hello","body":"First post"}' -i

# -i shows the response headers, -v shows the request too (great for debugging)` },
            { type: "p", text: "Postman / Insomnia / Bruno save those probes in a workspace your whole team can reuse. `curl` does the same in one shell command. Both are essential when an API misbehaves." },
            { type: "h", text: "Caching & ETags" },
            { type: "code", lang: "http", code: `GET /posts/42
→  200 OK
   ETag: "v9-abc123"
   Cache-Control: max-age=60
   {...post...}

# Later, the client asks again, conditionally:
GET /posts/42
If-None-Match: "v9-abc123"
→  304 Not Modified                    # no body, the client reuses its cache` },
            { type: "p", text: "ETags + Cache-Control let clients re-validate without re-downloading. Combine with a CDN and your read paths get free speedups. Worth setting for endpoints that change rarely." },
            { type: "h", text: "Mocking APIs in tests" },
            { type: "code", lang: "javascript", code: `// MSW (Mock Service Worker) — intercept fetch in tests with a mock server
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";

const server = setupServer(
  http.get("/api/posts", () => HttpResponse.json([{ id: 1, title: "Hi" }])),
);
beforeAll(() => server.listen());
afterAll(() => server.close());` },
            { type: "callout", variant: "tip", text: "Five things every API needs for happy consumers: an OpenAPI doc (or generated docs), a Postman/Insomnia collection, curl examples in the README, sensible status codes & error bodies, and a sandbox/test API key. Done right, you stop being the bottleneck." },
            { type: "quiz", question: "What's the win of an OpenAPI document over hand-written API docs?", options: ["It's shorter", "It's machine-readable — one source of truth that generates docs, typed clients, server stubs, and validation, all in sync", "Browsers render it natively", "It's required by REST"], answer: 1, explanation: "OpenAPI is the contract in machine-readable form. Tools turn it into Swagger UI, TS/Python/Go clients, validation, mock servers — all derived from the same file, so they don't drift." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* Authentication Basics                                                   */
/* ----------------------------------------------------------------------- */

const auth: Track = {
  slug: "auth",
  title: "Authentication Basics",
  short: "Auth",
  tagline: "Knowing who your users are — without getting hacked.",
  description:
    "Logins look simple and are full of sharp edges: password storage, session management, tokens, OAuth, password resets, account takeover. This track covers the concepts every web dev needs — authentication vs authorization, hashing, sessions vs JWTs — and why the right move is almost always to lean on a battle-tested provider instead of rolling your own.",
  emoji: "🔐",
  gradient: "from-fuchsia-500 to-purple-600",
  level: "Beginner → Intermediate",
  hours: 4,
  category: "supporting",
  prerequisites: [],
  modules: [
    {
      slug: "auth-101",
      title: "Who Are You? (Auth 101)",
      summary: "Authentication vs authorization, password hashing, sessions vs JWTs, and using a provider.",
      lessons: [
        {
          slug: "authn-vs-authz-and-passwords",
          title: "Authentication vs Authorization (and the Password Rule)",
          summary: "Two words people mix up, plus the one thing you must never do with passwords.",
          minutes: 11,
          body: [
            { type: "p", text: "Two similar words, two different jobs:" },
            { type: "list", items: [
              "Authentication (authN) — proving who you are. The login step. 'Is this really Ada?'",
              "Authorization (authZ) — deciding what you're allowed to do. Happens after, on every request. 'Ada is logged in, sure — but can she delete this project?'",
            ] },
            { type: "p", text: "You authenticate once; you authorize constantly. A logged-in (authenticated) user still gets a 403 (not authorized) if they try to touch something that isn't theirs." },
            { type: "h", text: "The password rule: never store the password" },
            { type: "p", text: "You must never store a user's password in a form you — or an attacker with a copy of your database — can read. Not plaintext, not encrypted-and-decryptable, not base64. Instead you store a hash: the output of a one-way function. You can check a password against the hash, but you can't reverse the hash back into the password." },
            { type: "ol", items: [
              "Sign up: hash the password, store the hash. Throw the password away.",
              "Log in: hash the submitted password the same way, compare to the stored hash. Match → it's them.",
              "You never need the original. 'Forgot password' sends a reset link — it can't email the password, because nobody has it.",
            ] },
            { type: "code", lang: "javascript", code: `import bcrypt from "bcrypt";

// on signup
const hash = await bcrypt.hash(plainPassword, 12);   // store this hash

// on login
const ok = await bcrypt.compare(submittedPassword, hash);   // true / false` },
            { type: "list", items: [
              "Use a slow, salted password hash built for the job: bcrypt, scrypt, or Argon2 — not MD5/SHA-256 (too fast, easy to brute-force).",
              "A salt — random data mixed into each hash — means two users with the same password get different hashes, and precomputed 'rainbow tables' are useless. Good libraries salt for you.",
              "The 'cost factor' (the 12 in the example) makes hashing deliberately slow, so guessing millions of passwords becomes expensive.",
            ] },
            { type: "try", label: "Safe to store?", lang: "text", prompt: `(a) password         → "hunter2"
(b) password_b64     → "aHVudGVyMg=="
(c) password_sha256  → "f52fbd...c3"
(d) password_bcrypt  → "$2b$12$Vx...gK"`, question: "Which of these is OK to keep in your users table?", reveal: "Only (d). (a) is plaintext — catastrophic. (b) base64 is just reversible encoding, not protection at all. (c) raw SHA-256 is unsalted and far too fast — crackable for common passwords in minutes with a GPU. (d) bcrypt is salted and intentionally slow — that's the one." },
            { type: "callout", variant: "warn", text: "Never log passwords (not even 'temporarily, for debugging'), never email them, never put them in URLs, and never send them to third-party analytics. The only place a plaintext password should exist is in transit over HTTPS, for the instant it takes to hash it." },
            { type: "quiz", question: "A user clicks 'Forgot password'. Why can't a well-built app just email them their current password?", options: ["Email is too slow", "The app doesn't have it — it only stored a one-way hash, which can't be reversed", "It would cost too much", "Passwords legally can't be sent over email"], answer: 1, explanation: "Proper apps store only a salted hash of the password, never the password itself. There's nothing to email back — hence the reset-link flow, which lets the user set a new one." },
          ],
        },
        {
          slug: "sessions-vs-jwt",
          level: "Intermediate",
          title: "Sessions vs JWTs",
          summary: "Two ways to remember a logged-in user across requests — and their trade-offs.",
          minutes: 12,
          body: [
            { type: "p", text: "HTTP is stateless: each request stands alone, with no memory of the last one. So after you log in, every following request has to re-prove it's you. There are two mainstream mechanisms, and both rely on the browser automatically attaching something to each request." },
            { type: "h", text: "Cookies: the delivery mechanism" },
            { type: "p", text: "A cookie is a small value the server sets (with a `Set-Cookie` header) that the browser stores and sends back automatically with every request to that site. Both approaches below typically ride in a cookie." },
            { type: "h", text: "Approach 1: server-side sessions" },
            { type: "ol", items: [
              "You log in. The server creates a session record (in a database, Redis, etc.) holding your user id and anything else, and generates a random session id.",
              "It sends that session id back in a cookie.",
              "Every later request includes the cookie; the server looks up the session by id and knows it's you.",
              "Logout = delete the session record. Instantly invalid everywhere.",
            ] },
            { type: "h", text: "Approach 2: JWTs (JSON Web Tokens)" },
            { type: "ol", items: [
              "You log in. The server builds a token containing claims (your user id, roles, an expiry) and cryptographically signs it with a secret.",
              "It sends the whole token to the client (ideally in an HttpOnly cookie).",
              "Every later request includes the token; the server verifies the signature and trusts the claims inside — no database lookup needed.",
              "The token stays valid until it expires. You can't easily 'cancel' one early without extra machinery (a denylist, or short lifetimes plus refresh tokens).",
            ] },
            { type: "flip", title: "Sessions vs JWT — tap to compare", cards: [
              { front: "Where does the user's state live?", back: "Sessions: on the server (id in the cookie, data in your store). JWT: in the token itself, held by the client — the server keeps only the signing secret." },
              { front: "Can you instantly revoke a login?", back: "Sessions: yes — delete the record. JWT: not easily — it's valid until it expires, unless you add a denylist or use short-lived tokens + refresh tokens." },
              { front: "Does verifying a request hit the database?", back: "Sessions: yes (look up the session). JWT: no (just verify the signature) — which is why it scales nicely across many servers." },
              { front: "Cookie or localStorage to store it?", back: "Prefer a cookie with HttpOnly (JS can't read it → safer against XSS), Secure (HTTPS only), and SameSite (limits CSRF). localStorage is readable by any script on the page — one XSS and the token's gone." },
            ] },
            { type: "callout", variant: "info", text: "A JWT is signed, not encrypted — anyone can base64-decode it and read the claims (paste one into jwt.io and see). So never put secrets in a JWT payload; the signature only guarantees it wasn't tampered with." },
            { type: "callout", variant: "tip", text: "Don't agonize over the choice early on. Sessions are simpler and easy to revoke — a fine default for most apps. JWTs shine for stateless APIs and many-service backends. Whatever you pick, your auth library handles the mechanics." },
            { type: "quiz", question: "What's the main trade-off of JWTs compared to server-side sessions?", options: ["JWTs are encrypted so nobody can read them", "JWTs can't be used with cookies", "JWTs avoid a DB lookup per request, but can't easily be revoked before they expire", "JWTs only work with React"], answer: 2, explanation: "Because the server trusts the signed token without storing anything, there's nothing to delete to log someone out — you wait for expiry or add a denylist/refresh-token scheme. The upside is no per-request session lookup." },
          ],
        },
        {
          slug: "use-an-auth-provider",
          level: "Intermediate",
          title: "Don't Roll Your Own: Use an Auth Provider",
          summary: "Why auth is a tarpit, what a provider gives you, and how 'Sign in with Google' works.",
          minutes: 10,
          body: [
            { type: "p", text: "You now know enough to see why 'I'll just build login myself' is usually a mistake. Authentication is a deep, security-critical surface, and the boring parts are exactly where breaches happen." },
            { type: "h", text: "Everything a real auth system has to do" },
            { type: "list", items: [
              "Secure signup, login, logout, and password hashing (you know this part now).",
              "Email verification and password-reset flows, with single-use, expiring tokens.",
              "Rate limiting and lockout to blunt brute-force and credential-stuffing attacks.",
              "Session/token management: expiry, refresh, revocation, 'log out everywhere'.",
              "Multi-factor auth (TOTP apps, SMS, passkeys/WebAuthn).",
              "Social login (OAuth with Google, GitHub, Apple…) and possibly enterprise SSO (SAML, OIDC).",
              "CSRF protection, secure cookie flags, and keeping current as best practices shift.",
            ] },
            { type: "p", text: "That's a product, not a feature. Get any piece subtly wrong and you've got an account-takeover bug. So unless auth is literally your business, use something that's been hardened by people who do this full-time." },
            { type: "h", text: "Your options" },
            { type: "list", items: [
              "A library you host: Auth.js (NextAuth), Lucia, Passport, Devise, django-allauth — you run it, but the hard logic is written and tested for you.",
              "A hosted service: Clerk, Auth0, Firebase Auth, Supabase Auth, AWS Cognito, WorkOS — they run the auth backend; you get drop-in UI components and an SDK.",
              "Either way you stop hand-rolling password resets, MFA, and OAuth dances — and you get a real audit trail plus security updates.",
            ] },
            { type: "h", text: "How 'Sign in with Google' (OAuth) works, briefly" },
            { type: "steps", title: "The OAuth login dance", items: [
              { label: "User clicks 'Sign in with Google'", detail: "Your app redirects the browser to Google's authorization page, passing your app's client id and the URL Google should send the user back to (the redirect URI)." },
              { label: "Google authenticates the user", detail: "Google handles the actual login (and MFA, device checks, etc.) and asks the user to consent to sharing their basic profile/email with your app." },
              { label: "Google redirects back with a code", detail: "The browser returns to your redirect URI with a short-lived authorization code in the URL." },
              { label: "Your server exchanges the code", detail: "Your backend sends that code (plus your client secret) to Google and gets back tokens — including the user's verified identity (an ID token / profile). Your app never sees the user's Google password." },
              { label: "You create your own session", detail: "Find or create the user in your database, then issue your normal session cookie or JWT. From here it's just a logged-in user like any other." },
            ] },
            { type: "callout", variant: "tip", text: "A good rule: you can build the login form; you should not build the security behind it. Wire up Auth.js or Clerk in an afternoon and spend your time on the app itself." },
            { type: "quiz", question: "When a user logs in via 'Sign in with Google', who handles checking their password?", options: ["Your app — Google forwards you the password to verify", "Google — your app never sees the password; it receives a code it exchanges for the user's verified identity", "The browser, locally", "Nobody — OAuth skips passwords entirely"], answer: 1, explanation: "Google authenticates the user entirely on its side. Your app gets an authorization code, exchanges it server-side for tokens proving who the user is, then creates its own session. You never touch their Google credentials." },
          ],
        },
      ],
    },
    {
      slug: "authorization-and-oauth",
      title: "Authorization & OAuth",
      summary: "Decide who can do what, and let users sign in with Google/GitHub the right way.",
      level: "Intermediate",
      lessons: [
        {
          slug: "authorization-in-depth",
          title: "Authorization in Depth: RBAC, ABAC, Ownership, Server-Side Enforcement",
          summary: "Three permission models, the ownership check you'll write a thousand times, and where to enforce it.",
          minutes: 13,
          level: "Intermediate",
          body: [
            { type: "p", text: "Authentication asks 'who are you?'. Authorization asks 'are you allowed to do THIS?' — and you'll write that second check on almost every request. A few patterns cover most of it." },
            { type: "h", text: "Role-based access control (RBAC)" },
            { type: "code", lang: "typescript", code: `type Role = "admin" | "editor" | "viewer";

const can: Record<Role, Set<string>> = {
  admin:  new Set(["post.read", "post.write", "user.manage"]),
  editor: new Set(["post.read", "post.write"]),
  viewer: new Set(["post.read"]),
};

function requirePermission(user: { role: Role }, action: string) {
  if (!can[user.role].has(action)) throw new ForbiddenError();
}` },
            { type: "p", text: "RBAC is the default. Map roles to permissions, check the permission. Simple, gets you 80% of the way for SaaS apps." },
            { type: "h", text: "Attribute / policy-based (ABAC)" },
            { type: "p", text: "When the answer depends on the data, not just the role: 'an editor can edit a post IF they authored it, OR if it's in their team, AND it's not locked'. Express rules as policies (CASL, Cedar, OpenFGA) instead of hard-coding `if` ladders." },
            { type: "h", text: "Resource ownership: the most common check" },
            { type: "code", lang: "typescript", code: `app.delete("/posts/:id", async (req, res) => {
  const post = await db.post.findUnique({ where: { id: req.params.id } });
  if (!post) return res.status(404).end();
  // The check most apps need every day:
  if (post.authorId !== req.user.id) return res.status(403).end();
  await db.post.delete({ where: { id: post.id } });
  res.status(204).end();
});` },
            { type: "h", text: "Server-side enforcement vs UI hiding" },
            { type: "callout", variant: "warn", text: "Hiding a 'Delete' button in the UI is a UX hint, not security. NEVER trust that the client only sends actions it's allowed to do — re-check on every endpoint. The server is the only enforcer that counts." },
            { type: "list", items: [
              "UI shows/hides actions based on permissions → friendlier interface.",
              "API verifies the SAME permissions on each request → actual security.",
              "Both, always. If only one, only the server side.",
            ] },
            { type: "quiz", question: "An attacker hides the 'Delete user' button on your admin page in DevTools and clicks it — wait, they can't, you removed it. But they hit `DELETE /api/users/42` from curl. Whose job is it to stop them?", options: ["The browser's", "The API's — server-side permission check on every endpoint, every time", "The frontend framework", "TypeScript"], answer: 1, explanation: "UI hiding is a courtesy to users. The actual security check has to be on the API — anything else is bypassable with a curl command." },
          ],
        },
        {
          slug: "oauth-and-oidc",
          title: "OAuth 2.0 & OIDC: Auth Code + PKCE, Tokens, Scopes",
          summary: "Sign in with Google/GitHub: the flow, the three tokens, and scopes & consent.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "OAuth 2.0 is the protocol behind 'Sign in with Google'. OIDC (OpenID Connect) is the thin layer on top that adds 'who is the user' on top of OAuth's 'what can they do'." },
            { type: "h", text: "The Authorization Code flow with PKCE" },
            { type: "steps", title: "The flow in five steps", items: [
              { label: "Client makes a PKCE code_verifier + challenge", detail: "Random string + its SHA-256 hash. Replaces the old 'client secret' for public clients (SPAs, mobile)." },
              { label: "Redirect to the provider with the challenge", detail: "Browser goes to e.g. `https://accounts.google.com/o/oauth2/v2/auth?...&code_challenge=...&code_challenge_method=S256`." },
              { label: "User logs in & consents to scopes", detail: "Provider authenticates the user, asks them to grant the requested scopes (email, profile, etc.)." },
              { label: "Provider redirects back with a code", detail: "Browser returns to your redirect_uri with `?code=abc...`. The code alone is useless without the verifier." },
              { label: "Server exchanges code + verifier for tokens", detail: "POST to the token endpoint. You get back access/refresh/ID tokens. Now you know who the user is and create your session." },
            ] },
            { type: "h", text: "Three tokens, three jobs" },
            { type: "flip", title: "Tap each token", cards: [
              { front: "Access token", back: "Short-lived (minutes to ~an hour). Sent on each API call to the provider (e.g. Google Calendar API). Treats holder = authorized." },
              { front: "Refresh token", back: "Long-lived. Stored ONLY by your server. Used to get a new access token when the old one expires, without re-logging-in the user." },
              { front: "ID token (OIDC)", back: "A JWT with verified user identity claims (sub, email, name). YOU read it to create your local user record. NEVER send to other APIs as auth." },
              { front: "Where do they live?", back: "Refresh + (often) access token: HttpOnly cookie or your server's DB. ID token: read once on login, then discarded. Never put refresh tokens in localStorage." },
            ] },
            { type: "h", text: "Scopes & consent" },
            { type: "list", items: [
              "Ask for the LEAST you need: `openid email profile` is enough for sign-in. Don't ask for Calendar/Drive unless you use them.",
              "Users see the scopes on the consent screen. Over-asking is the #1 reason consent fails.",
              "If you need a new scope later, you re-prompt — the user grants it once.",
            ] },
            { type: "callout", variant: "tip", text: "Don't implement this from scratch. Auth.js (NextAuth), Clerk, Auth0, Supabase Auth — they handle the flow, the token storage, the refresh, and the edge cases. You configure the providers and the redirect URI." },
            { type: "quiz", question: "Why does PKCE replace the old 'client secret' for SPAs and mobile apps?", options: ["It's a newer standard", "An SPA/mobile app can't keep a secret (anyone can read it from the bundle); PKCE makes the auth code useless without a freshly-generated, never-stored verifier", "PKCE is faster", "Client secrets are deprecated everywhere"], answer: 1, explanation: "A public client can't hold a server-grade secret. PKCE replaces it with a per-flow ephemeral verifier — the provider knows the code + verifier came from the same originator, without anything having to live in the binary." },
          ],
        },
      ],
    },
    {
      slug: "hardening-and-practice",
      title: "Hardening & Real-World Auth",
      summary: "MFA & passkeys, defending against common attacks, and wiring up a real auth library.",
      level: "Advanced",
      lessons: [
        {
          slug: "hardening",
          title: "Hardening: MFA, Passkeys, Lockout, CSRF & Breach Response",
          summary: "The defences that turn 'has a login' into 'is actually hard to compromise'.",
          minutes: 14,
          level: "Advanced",
          body: [
            { type: "p", text: "Beyond the basics, five hardening moves cover the bulk of real-world attack surface: MFA, passkeys, brute-force protection, CSRF/session-fixation defences, and a plan for the day a credential leaks." },
            { type: "h", text: "MFA: TOTP, SMS, passkeys" },
            { type: "list", items: [
              "TOTP (Authenticator apps) — a rotating 6-digit code. Cheap, strong. The good default.",
              "SMS codes — better than nothing, but vulnerable to SIM-swap; OK as fallback only.",
              "Passkeys (WebAuthn) — phishing-resistant, replace passwords entirely. The future; supported in every major browser and OS. Roll out as 'add a passkey' alongside password.",
            ] },
            { type: "h", text: "Rate limiting & account lockout" },
            { type: "code", lang: "javascript", code: `// Per-user + per-IP login rate limit (sliding window in Redis)
async function tryLogin(email, ip) {
  const tries = await redis.incr(\`login:\${email}\`);
  await redis.expire(\`login:\${email}\`, 15 * 60);             // 15 min window
  if (tries > 10) throw new TooManyLoginsError();             // freeze, require reset
  if ((await redis.incr(\`login:ip:\${ip}\`)) > 50) throw new TooManyLoginsError();
}` },
            { type: "p", text: "Combine: a few attempts per account, and a higher cap per IP. Add a CAPTCHA after N misses. Don't permanently lock accounts (that's a DoS vector for legitimate users) — temporarily freeze and require a reset." },
            { type: "h", text: "Secure cookies, CSRF & session fixation" },
            { type: "flip", title: "Cookie & session attacks — tap to reveal", cards: [
              { front: "What does `Secure; HttpOnly; SameSite=Lax` give you?", back: "Secure → cookie only sent over HTTPS. HttpOnly → JS can't read it (XSS-resistant). SameSite=Lax → blocks most cross-site requests, killing CSRF on POST/PUT/DELETE." },
              { front: "When do you still need CSRF tokens?", back: "If your app uses cookies for auth AND accepts state-changing requests from forms or third-party origins. Modern frameworks (Next, Rails, Django) include CSRF tokens automatically — keep them on." },
              { front: "Session fixation", back: "Attacker sets a known session ID on the victim, victim logs in, attacker now uses that ID. Defence: ALWAYS issue a new session ID on login and on privilege escalation." },
              { front: "What about Authorization: Bearer tokens?", back: "No cookies → no CSRF in the classic sense. But you still need: short-lived tokens, refresh + rotation, and storage that survives XSS (HttpOnly cookie is still best for refresh tokens)." },
            ] },
            { type: "h", text: "Breach response: what to do BEFORE you need to" },
            { type: "list", items: [
              "Have a way to invalidate every session at once (a `sessions_invalidated_after` timestamp on the user, checked against the session's iat).",
              "Email confirms on password changes and new logins from new devices.",
              "Force a password reset / require MFA on suspicious activity.",
              "Log auth events (login, logout, MFA, password change, role change) — searchable, retained for at least 30 days.",
            ] },
            { type: "callout", variant: "warn", text: "If a secret leaks (key in git, log file, breach), rotate FIRST, audit later. 'I'll fix it after the demo' is how small leaks become incidents." },
            { type: "quiz", question: "Which cookie attribute defends against most CSRF on POST/PUT/DELETE without you adding a CSRF token?", options: ["HttpOnly", "Secure", "SameSite=Lax (or Strict)", "Domain"], answer: 2, explanation: "SameSite=Lax tells the browser NOT to send the cookie on cross-site requests that change state. It's a huge mitigation; most frameworks also keep CSRF tokens for defence-in-depth on form posts." },
          ],
        },
        {
          slug: "auth-in-practice",
          title: "Auth in Practice: Auth.js, Clerk, Middleware & SSO",
          summary: "Wire up a real provider, protect routes/middleware, and handle multi-tenant SSO.",
          minutes: 13,
          level: "Advanced",
          body: [
            { type: "p", text: "Real apps use a library. Two paths: self-hosted (Auth.js / NextAuth, Lucia, Passport, Devise) or managed (Clerk, Auth0, Supabase Auth, WorkOS). Different trade-offs, same end state: a function that tells you who's making the request." },
            { type: "h", text: "Auth.js (NextAuth) in 12 lines" },
            { type: "code", lang: "typescript", code: `// auth.ts
import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  session: { strategy: "database" },
});

// app/api/auth/[...nextauth]/route.ts
export const { GET, POST } = handlers;` },
            { type: "h", text: "Protecting API routes & middleware" },
            { type: "code", lang: "typescript", code: `// app/api/posts/route.ts
import { auth } from "@/auth";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return new Response("Unauthorized", { status: 401 });
  // ...session.user is the typed current user
}` },
            { type: "code", lang: "typescript", code: `// middleware.ts — runs before every request
import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isProtected = req.nextUrl.pathname.startsWith("/dashboard");
  if (isProtected && !isLoggedIn) return NextResponse.redirect(new URL("/login", req.url));
});` },
            { type: "h", text: "Managed alternatives" },
            { type: "list", items: [
              "Clerk — drop-in UI components + SDK; passkeys, MFA, sessions managed for you. Fastest to ship a real auth UI.",
              "Auth0 / WorkOS — enterprise SSO (SAML), audit logs, scale. WorkOS leans 'SSO for B2B'.",
              "Supabase Auth — bundled with the Supabase Postgres + storage stack; great if you're already there.",
              "All work behind the same boundary in your code: `const user = await getCurrentUser();` plus a middleware gate.",
            ] },
            { type: "h", text: "Multi-tenant SAML SSO (enterprise table-stakes)" },
            { type: "p", text: "B2B customers want their employees to sign in with the company's IdP (Okta, Entra/Azure AD). SAML and OIDC are the protocols; per-tenant configuration plus a 'just-in-time' user creation is the typical setup. WorkOS, Auth0, and Clerk all handle the per-tenant config so you don't run a SAML library yourself." },
            { type: "callout", variant: "tip", text: "Cleanest architecture: a single `getCurrentUser()` server helper that's the ONLY caller into your auth library. Every route, every server action, every middleware imports that helper — so swapping providers later is one file." },
            { type: "quiz", question: "Why is multi-tenant SAML SSO usually the moment to reach for a managed provider (WorkOS/Auth0/Clerk)?", options: ["SAML isn't a real standard", "Per-tenant config (each customer's IdP has its own endpoints/certs), SAML XML quirks, and the security surface make rolling it yourself a long project — managed providers handle the per-tenant glue", "It's only available as a SaaS", "You can't run SAML in Node"], answer: 1, explanation: "SAML's tenant-by-tenant configuration plus the cryptographic edge cases make a do-it-yourself implementation a long, ongoing project. Specialized providers handle the per-tenant admin and the protocol — you wire up sessions and you're done." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* Deployment & Hosting                                                    */
/* ----------------------------------------------------------------------- */

const deployment: Track = {
  slug: "deployment",
  title: "Deployment & Hosting",
  short: "Deployment",
  tagline: "Get your app off localhost and onto the internet.",
  description:
    "A project on your laptop isn't a product until other people can reach it. This track covers what 'deploying' actually involves — build steps, where frontends and backends live, environment variables and secrets, custom domains, HTTPS, and the push-to-deploy workflow that makes shipping a non-event.",
  emoji: "🚀",
  gradient: "from-emerald-500 to-teal-600",
  level: "Beginner",
  hours: 4,
  category: "supporting",
  prerequisites: [],
  modules: [
    {
      slug: "ship-it",
      title: "Ship It",
      summary: "From localhost to a live URL — builds, hosts, env vars, domains, and HTTPS.",
      lessons: [
        {
          slug: "what-deploying-means",
          title: "What 'Deploying' Actually Means",
          summary: "localhost vs the internet, build steps, and where your code runs.",
          minutes: 10,
          body: [
            { type: "p", text: "When you run `npm run dev`, the app is served from your machine at `localhost:3000` — a URL only you can reach. Deploying means putting the app on a server with a public address so anyone can reach it. That server is provided by a host (Vercel, Netlify, Render, Railway, Fly.io, a cloud VM, …)." },
            { type: "h", text: "The build step" },
            { type: "p", text: "Most modern apps aren't shipped as the source you wrote. A build command (`npm run build`) transforms your source — bundling and minifying JS, compiling TypeScript, processing CSS, generating static pages — into an optimized set of files (often a `dist/` or `.next/` folder). That output is what actually gets served. Dev mode is for fast feedback; the build is for production." },
            { type: "h", text: "Frontend vs backend hosting" },
            { type: "list", items: [
              "A static frontend (plain HTML/CSS/JS, or a built SPA) is just files — any static host or CDN can serve it: Vercel, Netlify, GitHub Pages, Cloudflare Pages.",
              "A frontend framework with server features (Next.js, SvelteKit, Nuxt, Remix) needs a host that can run server code — Vercel and Netlify do this; so do Render/Railway/Fly.",
              "A standalone backend (Express, FastAPI, Rails…) runs as a long-lived process — Render, Railway, Fly.io, or a cloud VM. It needs a port, and usually a database alongside it.",
              "A database is its own hosted service — managed Postgres/MySQL/Mongo (Neon, Supabase, PlanetScale, RDS…). Your backend connects to it via a connection string.",
            ] },
            { type: "steps", title: "The modern deploy workflow (git push → live)", items: [
              { label: "Push your repo to GitHub", detail: "Hosts deploy from a Git repo. Make sure the project builds cleanly and that `node_modules`, `.env`, and build output are gitignored." },
              { label: "Connect the repo to a host", detail: "In Vercel/Netlify/Render: 'New Project' → pick the GitHub repo. It auto-detects the framework and the build command." },
              { label: "Set environment variables", detail: "Anything secret or environment-specific (API keys, database URL) goes in the host's dashboard, not in the repo. (Next lesson.)" },
              { label: "Deploy", detail: "The host runs your build command, then serves the output at a URL like `your-app.vercel.app`. First deploy done." },
              { label: "Every push redeploys", detail: "Push to your main branch → production updates automatically. Open a pull request → many hosts give you a preview deployment at its own URL, to review before merging." },
            ] },
            { type: "callout", variant: "tip", text: "Before you ever deploy, run the production build locally: `npm run build` then `npm run start`. Build-time errors (a type error, a bad import) are far cheaper to find on your machine than in a failed deployment." },
            { type: "quiz", question: "Why isn't `npm run dev` what gets used in production?", options: ["It's illegal to use in production", "Dev mode is optimized for fast feedback; production needs the optimized build output (bundled, minified, compiled)", "It only works on weekdays", "Production can't run JavaScript"], answer: 1, explanation: "Dev servers prioritize instant rebuilds and helpful errors. The build step produces small, optimized, precompiled files — and that's what hosts serve to real users." },
          ],
        },
        {
          slug: "environment-variables-and-secrets",
          title: "Environment Variables & Secrets",
          summary: "Keep keys out of your code, and pass config in per-environment.",
          minutes: 11,
          body: [
            { type: "p", text: "Your code needs values that change between environments and must not live in the repo: database URLs, API keys, signing secrets. The standard answer is environment variables — key/value pairs supplied to the program by its environment rather than hard-coded in source." },
            { type: "h", text: "Locally: a .env file" },
            { type: "code", lang: "bash", code: `# .env  — at the project root, NEVER committed
DATABASE_URL="postgres://user:pass@localhost:5432/myapp"
STRIPE_SECRET_KEY="sk_test_..."
JWT_SECRET="a-long-random-string"` },
            { type: "code", lang: "bash", code: `# .gitignore  — make sure these lines are here
.env
.env.local` },
            { type: "p", text: "In Node.js you read them from `process.env`. Modern frameworks (Next.js, Vite, etc.) load `.env` files for you; in plain Node use a loader like `dotenv`." },
            { type: "code", lang: "javascript", code: `const dbUrl = process.env.DATABASE_URL;
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
  throw new Error("JWT_SECRET is not set");   // fail fast & loud
}` },
            { type: "callout", variant: "warn", text: "Never commit a `.env` file or paste a real key into code, a screenshot, a chat, or a public issue. If a secret leaks, treat it as compromised: rotate it (generate a new one, update everywhere it's used) — deleting the commit is not enough once it's been pushed." },
            { type: "h", text: "In production: the host's dashboard" },
            { type: "list", items: [
              "Every host (Vercel, Netlify, Render, Railway, Fly…) has an Environment Variables / Secrets section. Add the same keys there with their production values.",
              "Many hosts let you scope variables per environment — production vs preview vs development.",
              "Changing a variable usually requires a redeploy to take effect.",
              "Keep an `.env.example` in the repo: the same keys with blank or dummy values, so teammates know what to set.",
            ] },
            { type: "callout", variant: "info", text: "Frontend gotcha: anything bundled into client-side code is public — users can read it in DevTools. Frameworks make this explicit with a prefix (e.g. `NEXT_PUBLIC_…` in Next.js, `VITE_…` in Vite): only prefixed variables are exposed to the browser. Never put a real secret behind that prefix." },
            { type: "try", label: "Safe or not?", lang: "javascript", prompt: `// (a) committed to the repo, inside a client component:
const KEY = "sk_live_51H...";

// (b) in .env.local (gitignored), read on the server:
const KEY = process.env.STRIPE_SECRET_KEY;

// (c) in .env.local: NEXT_PUBLIC_STRIPE_SECRET = "sk_live_..."`, question: "Which of (a), (b), (c) is the safe one?", reveal: "Only (b). (a) hard-codes a live secret in source that ships to the browser — doubly wrong. (c) puts a secret behind the NEXT_PUBLIC_ prefix, which deliberately exposes it to the client. (b) reads it from a gitignored env file on the server only — that's the pattern. (Publishable keys, which are designed to be public, are the exception — those are fine in client code.)" },
            { type: "quiz", question: "Where should you store your production database password?", options: ["In a config.js file committed to the repo", "In the hosting platform's environment variables / secrets settings", "In a comment in your code", "Hard-coded in the frontend so it loads fast"], answer: 1, explanation: "Production secrets belong in the host's environment-variable settings — never in the repo, never in client code. Locally, use a gitignored `.env` file." },
          ],
        },
        {
          slug: "domains-https-going-live",
          level: "Intermediate",
          title: "Domains, HTTPS & Going Live",
          summary: "Point a custom domain at your app, get HTTPS automatically, and roll back when needed.",
          minutes: 10,
          body: [
            { type: "p", text: "Hosts give you a default URL like `my-app.vercel.app`. To use your own — `myapp.com` — you register a domain (Namecheap, Cloudflare, Google Domains, …) and point it at the host with DNS records." },
            { type: "h", text: "DNS, briefly" },
            { type: "p", text: "DNS is the internet's address book: it maps human-friendly names to servers. You configure it at your domain registrar (or wherever you manage the domain's DNS). The records you'll touch:" },
            { type: "flip", title: "DNS records — tap to reveal", cards: [
              { front: "A record", back: "Maps a domain to an IPv4 address, e.g. myapp.com → 76.76.21.21. (AAAA is the same idea for IPv6.)" },
              { front: "CNAME record", back: "Maps a name to another name, e.g. www.myapp.com → my-app.vercel.app. Common for subdomains; can't be used on the bare root domain." },
              { front: "TXT record", back: "Arbitrary text — used to prove you own the domain (verification) and for email settings like SPF/DKIM." },
              { front: "TTL", back: "Time To Live — how long resolvers cache a record. After a change, allow up to the TTL (sometimes a few hours) for it to fully take effect — that's 'DNS propagation'." },
            ] },
            { type: "h", text: "Connecting the domain" },
            { type: "ol", items: [
              "In the host's dashboard, add your domain to the project.",
              "The host tells you exactly which records to create (an A record for the root, a CNAME for `www`, maybe a TXT to verify ownership).",
              "Add those records at your DNS provider.",
              "Wait for propagation. The host detects the records and issues a TLS certificate for you — usually free, via Let's Encrypt — so `https://` just works. Most hosts also auto-redirect `http://` to `https://`.",
            ] },
            { type: "callout", variant: "info", text: "HTTPS isn't optional anymore: browsers flag plain HTTP as 'Not Secure', and features like service workers, geolocation, and camera access only work over HTTPS. Modern hosts provision and renew the certificate automatically — you rarely have to think about it." },
            { type: "h", text: "After you're live" },
            { type: "list", items: [
              "Preview deployments: every branch/PR gets its own URL — share it and test it before it touches production.",
              "Rollbacks: a bad deploy can usually be reverted to the previous one with one click in the dashboard — faster than git-reverting and redeploying.",
              "Logs & analytics: the host shows build logs, runtime logs, and traffic — your first stop when production misbehaves.",
              "Custom domains can also redirect: send `www.myapp.com` → `myapp.com` (or vice versa) so you have one canonical URL.",
            ] },
            { type: "quiz", question: "You added a custom domain and a few minutes later it still shows the old site (or nothing). Most likely cause?", options: ["The internet is broken", "DNS changes haven't propagated yet — give it time (up to the TTL)", "You need to rebuild your whole app", "Custom domains aren't allowed"], answer: 1, explanation: "DNS records are cached around the world; after a change it can take minutes to a few hours to fully propagate. As long as the records match what the host asked for, waiting is the fix." },
          ],
        },
      ],
    },
    {
      slug: "cicd-and-containers",
      title: "CI/CD & Containers",
      summary: "Automate tests and deploys on every PR, then package the app to run anywhere.",
      level: "Intermediate",
      lessons: [
        {
          slug: "ci-cd",
          title: "CI/CD with GitHub Actions",
          summary: "Run tests/lint on every PR and ship preview + production deploys automatically.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "CI runs your checks on every push; CD takes the green build and ships it. GitHub Actions handles both with a YAML file in `.github/workflows/`." },
            { type: "h", text: "A CI workflow that catches regressions" },
            { type: "code", lang: "yaml", code: `# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request:
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '24', cache: 'npm' }
      - run: npm ci
      - run: npm run lint
      - run: npm test -- --reporter=dot
      - run: npm run build` },
            { type: "list", items: [
              "Required pieces: checkout, set up the runtime, install deps, lint, test, build. Anything green here is a buildable commit.",
              "`npm ci` (over `npm install`) installs exactly the lockfile — fast and deterministic.",
              "Cache dependencies (`cache: 'npm'`) — a green CI in under a minute keeps the loop tight.",
              "Combined with branch protection rules, you can require these to pass before a PR can merge to main.",
            ] },
            { type: "h", text: "From CI to CD: deploys" },
            { type: "list", items: [
              "Modern hosts (Vercel, Netlify, Render, Railway, Fly) connect to your GitHub repo and deploy on every push — push to main → production; open a PR → preview URL.",
              "When you want self-hosted CD, the GitHub Action does the deploy step itself (e.g. `vercel deploy --prebuilt`, `flyctl deploy`, `gh release create`, `docker push` + cluster update).",
              "Preview environments per PR are the single biggest CD upgrade — review with the URL, not screenshots.",
            ] },
            { type: "h", text: "Per-branch / per-PR previews" },
            { type: "code", lang: "yaml", code: `# A typical deploy step on PRs, using the host's CLI
- name: Deploy preview
  if: github.event_name == 'pull_request'
  run: |
    npm i -g vercel
    vercel pull --yes --environment=preview --token=$VERCEL_TOKEN
    vercel build --token=$VERCEL_TOKEN
    URL=$(vercel deploy --prebuilt --token=$VERCEL_TOKEN)
    echo "Preview: $URL" >> $GITHUB_STEP_SUMMARY` },
            { type: "callout", variant: "tip", text: "Two more pieces transform a CI/CD pipeline: a status check that comments the preview URL on the PR, and required reviews + required checks on main. Suddenly nothing untested or unseen reaches production." },
            { type: "quiz", question: "What's the practical effect of preview deployments per PR?", options: ["Production gets bigger", "Reviewers get a live URL of THIS branch's changes — review by clicking, not by reading diffs alone", "They replace tests", "Required by GitHub"], answer: 1, explanation: "Each PR builds and deploys to its own URL. Reviewers (and designers, PMs, etc.) click through the actual change in a real browser before approving — far higher signal than reading a diff." },
          ],
        },
        {
          slug: "containers-and-servers",
          title: "Containers & Servers: Docker, Health Checks, PaaS vs VMs",
          summary: "Package once with Docker, run with process managers, pick the right host for the workload.",
          minutes: 13,
          level: "Intermediate",
          body: [
            { type: "p", text: "Containers let you package the app + its runtime so it runs the same on your laptop, CI, and production. A handful of patterns cover most production workloads." },
            { type: "h", text: "A small, multi-stage Dockerfile" },
            { type: "code", lang: "dockerfile", code: `# Build stage
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Runtime stage — smaller image, fewer attack surface
FROM node:24-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY package*.json ./
USER node
EXPOSE 3000
HEALTHCHECK CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "dist/server.js"]` },
            { type: "list", items: [
              "Multi-stage: build artifacts in stage 1, copy only what's needed into stage 2 — small image, no dev tools left over.",
              "`USER node` runs as non-root. Always.",
              "`HEALTHCHECK` lets Docker (and orchestrators) restart unhealthy containers automatically.",
              "`.dockerignore` (next to your `Dockerfile`) keeps `node_modules`, `.git`, `.env*` out of the build context.",
            ] },
            { type: "h", text: "Process managers & health checks" },
            { type: "list", items: [
              "Inside the container, your app IS the process — no PM2 needed on most platforms.",
              "Expose `/health` and `/ready` endpoints. Orchestrators use them to route traffic only to ready instances.",
              "Handle SIGTERM gracefully: stop accepting new requests, finish in-flight ones, then exit. This is how zero-downtime deploys work.",
            ] },
            { type: "h", text: "Cloud VMs vs PaaS vs serverless" },
            { type: "flip", title: "Pick a host — tap to compare", cards: [
              { front: "PaaS (Render, Railway, Fly, Heroku-style)", back: "Connect your repo, set env vars, done. Auto-build (or use your Dockerfile), zero-downtime deploys, simple to operate. The right default for most apps." },
              { front: "Serverless / Fluid Compute (Vercel, AWS Lambda, Cloudflare Workers)", back: "Scale to zero, pay per invocation/CPU. Excellent for spiky traffic, edge latency, and Next.js/Express/FastAPI apps. Watch for cold starts and per-request limits." },
              { front: "Cloud VM (DigitalOcean, Hetzner, Linode, AWS EC2)", back: "Full control. You install Docker / systemd / nginx. Most flexibility, most responsibility (security patches, backups, reverse proxies). Choose if a PaaS won't do." },
              { front: "Kubernetes", back: "When you have many services, fine-grained scaling, and a team to run it. Powerful and operationally heavy — most teams should NOT start here." },
            ] },
            { type: "callout", variant: "tip", text: "Start with a PaaS (Vercel for the frontend, Render/Railway/Fly for a backend, a managed Postgres). Move to VMs or Kubernetes only when you hit a wall. The boring stack is plenty fast." },
            { type: "quiz", question: "What's the main reason to use a multi-stage Docker build?", options: ["Docker requires it", "The final image excludes build-time tools (compilers, dev deps), keeping the production image small and the attack surface low", "It builds faster", "Single-stage Dockerfiles can't run Node"], answer: 1, explanation: "Stage 1 has everything needed to build; stage 2 starts fresh and only copies the built output + production deps. Smaller image, faster pulls, less to exploit." },
          ],
        },
      ],
    },
    {
      slug: "production-and-scale",
      title: "Production Concerns & Scaling",
      summary: "Logs, monitoring, zero-downtime deploys, and how to scale when traffic shows up.",
      level: "Advanced",
      lessons: [
        {
          slug: "production-concerns",
          title: "Production Concerns: Logs, Monitoring, Rollbacks, CDNs",
          summary: "The four things you'll want before the first 'is the site down?' message.",
          minutes: 13,
          level: "Advanced",
          body: [
            { type: "p", text: "An app in production has a few non-negotiable concerns: you can see what happened (logs + errors), you know when it's broken (monitoring), you can undo a bad deploy (rollback), and slow paths are cached (CDN)." },
            { type: "h", text: "Logging & error tracking" },
            { type: "code", lang: "javascript", code: `// Structured logs (pino) — searchable JSON, level-aware
import pino from "pino";
export const log = pino({ level: process.env.LOG_LEVEL ?? "info" });

log.info({ userId, route: req.url, ms: elapsed }, "request handled");
log.error({ err, userId }, "payment failed");

// Error tracker (Sentry) catches throws + sends stack traces with context
import * as Sentry from "@sentry/node";
Sentry.init({ dsn: process.env.SENTRY_DSN, tracesSampleRate: 0.1 });` },
            { type: "list", items: [
              "Structured JSON logs — every host (Vercel, Render, Fly, AWS) ingests them, you can query by field.",
              "Add request id / user id / tenant id to every log line — debugging a single user's session becomes one filter.",
              "Sentry / Rollbar / Bugsnag catch unhandled errors with full stack + breadcrumbs. The first install is the highest-ROI hour you'll spend.",
            ] },
            { type: "h", text: "Uptime monitoring & alerts" },
            { type: "list", items: [
              "External: a ping to `/health` every minute from BetterStack / UptimeRobot / Cronitor. Alerts in Slack/SMS when it fails.",
              "Internal: rates of 5xx errors and p95 latency, with thresholds. Datadog, New Relic, Grafana — or your host's built-in metrics.",
              "Synthetic checks: an end-to-end script that logs in and clicks 'Buy' every 5 minutes. Catches half the prod bugs your dashboards miss.",
            ] },
            { type: "h", text: "Zero-downtime deploys & rollbacks" },
            { type: "list", items: [
              "Spin up the new version alongside the old, wait for `/ready`, switch traffic, drain the old. Modern hosts handle this for you.",
              "Always have a one-click rollback to the previous deploy. If the new one's broken, revert FIRST, debug after.",
              "DB migrations need to be backwards-compatible during a rolling deploy — add columns first, deploy code that uses them, then drop in a later release.",
            ] },
            { type: "h", text: "Caching & CDNs" },
            { type: "code", lang: "http", code: `# Cache aggressively for hashed asset filenames; never for HTML
Cache-Control: public, max-age=31536000, immutable     # /assets/main.a8f31.js
Cache-Control: no-cache                                # /index.html

# Stale-While-Revalidate — serve cached, refresh in background
Cache-Control: public, max-age=60, stale-while-revalidate=600` },
            { type: "callout", variant: "tip", text: "A small ops checklist before any real launch: /health endpoint, structured logs, error tracker, uptime ping, alert channel, a documented one-line rollback, and a runbook for the top 3 likely incidents." },
            { type: "quiz", question: "An auto-deploy ships a bad change and prod is broken. What's the right order?", options: ["Debug carefully on prod to understand the bug", "Rollback to the previous deploy FIRST (one click on most hosts), then investigate with the logs/Sentry", "Push a fix as fast as possible without testing", "Take the site offline"], answer: 1, explanation: "Rollbacks are the fastest path back to a working site for users. Once the bleeding stops, you can investigate the cause and fix forward at a normal pace, without an outage clock running." },
          ],
        },
        {
          slug: "scaling-and-cost",
          title: "Scaling & Cost: Horizontal Scale, Queues, DB Ops, the Bill",
          summary: "When traffic shows up — add instances, push work to queues, run safe DB ops, watch the cost.",
          minutes: 13,
          level: "Advanced",
          body: [
            { type: "p", text: "Scale is rarely a single problem. It's instances, background work, database, and money — usually in that order." },
            { type: "h", text: "Horizontal vs vertical scaling" },
            { type: "list", items: [
              "Vertical — bigger box (more CPU/RAM). Easy, hits a ceiling, expensive at the top.",
              "Horizontal — more boxes. Cheaper per unit, near-unlimited ceiling, requires stateless instances.",
              "Stateless = sessions in Redis/DB, file uploads to object storage (S3/R2/Blob), no 'sticky' local state. Once stateless, your host's autoscaler just works.",
            ] },
            { type: "h", text: "Background jobs & queues" },
            { type: "code", lang: "javascript", code: `// Don't make the user's request wait on slow side-effects
// Web request → enqueue job → return 202; worker processes it
import { Queue, Worker } from "bullmq";

const emails = new Queue("emails", { connection: redis });
await emails.add("welcome", { userId }, { attempts: 3, backoff: { type: "exponential", delay: 1000 } });

// In a separate worker process:
new Worker("emails", async (job) => sendWelcome(job.data.userId), { connection: redis });` },
            { type: "list", items: [
              "BullMQ (Node), Celery (Python), Sidekiq (Ruby), or platform-native (Vercel Queues, AWS SQS) — pick what fits your runtime.",
              "Always set retries with exponential backoff and a dead-letter queue for poison jobs.",
              "Anything that takes >200ms and isn't the user's main flow is queue-shaped.",
            ] },
            { type: "h", text: "DB ops in production" },
            { type: "list", items: [
              "Backups — managed Postgres: enable PITR. Self-hosted: pg_dump + WAL-G; store off-host; TEST restore.",
              "Migrations — always backwards-compatible during a rolling deploy. Add column → deploy code → backfill → switch reads → drop old.",
              "Read replicas — split reads off the primary once a single Postgres struggles. Most managed Postgres makes this a setting.",
              "Connection pooling — externalize the pool (PgBouncer, Neon Pooler) once you have many app instances.",
            ] },
            { type: "h", text: "Watching the bill" },
            { type: "list", items: [
              "Tag resources (env, service, owner) so the bill is attributable.",
              "Enable cost alerts in your cloud provider — set a hard cap if you can.",
              "Watch egress (data out of your cloud is expensive). CDNs and edge caching usually pay for themselves.",
              "Dev/preview environments should auto-pause when idle (most modern Postgres providers do this).",
            ] },
            { type: "callout", variant: "warn", text: "The most common 'scaling' issue isn't traffic — it's a missing index, an N+1 query, or a synchronous job that should be async. Profile the slow path before you reach for more instances. Hardware is the last lever." },
            { type: "quiz", question: "Your signup endpoint takes 4 seconds because it sends a welcome email synchronously. Best fix?", options: ["Add more servers", "Move the email to a background queue and return immediately — the user's request finishes in <100ms, the email is processed by a worker", "Replace the email provider", "Tell users to be patient"], answer: 1, explanation: "Side effects that aren't part of the user's primary flow belong in queues. The web request returns fast; a worker handles the slow part with retries. Lower latency for users AND more resilient behavior on email-provider hiccups." },
          ],
        },
      ],
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* Testing                                                                 */
/* ----------------------------------------------------------------------- */

const testing: Track = {
  slug: "testing",
  title: "Testing",
  short: "Testing",
  tagline: "Change code without holding your breath.",
  description:
    "Tests are how you know you didn't break anything — and how you change code confidently instead of carefully. This track covers why tests pay off, the testing pyramid, writing your first unit tests with Vitest or Jest, testing UI the way users actually use it with Testing Library, and a taste of end-to-end testing with Playwright.",
  emoji: "🧪",
  gradient: "from-rose-500 to-pink-600",
  level: "Beginner → Intermediate",
  hours: 5,
  category: "supporting",
  prerequisites: [],
  modules: [
    {
      slug: "tests-that-earn-their-keep",
      title: "Tests That Earn Their Keep",
      summary: "Why test, the pyramid, unit tests, component tests, and a smoke of e2e.",
      lessons: [
        {
          slug: "why-test-and-the-pyramid",
          title: "Why Test? The Testing Pyramid",
          summary: "What tests actually buy you, and how to spend your testing effort.",
          minutes: 9,
          body: [
            { type: "p", text: "A test is just code that runs your code and checks the result is what you expected. You write it once; it runs forever, automatically. The payoff isn't 'proving the code works today' — it's catching the day six months from now when an unrelated change quietly breaks it. Tests are a safety net that turns 'I'm scared to touch this' into 'change it and see if anything goes red'." },
            { type: "h", text: "What you get" },
            { type: "list", items: [
              "Regression safety — refactor or add features without re-checking everything by hand.",
              "Living documentation — a good test name says what the code is supposed to do.",
              "Design pressure — code that's hard to test is usually code that's too tangled. Tests nudge you toward smaller, clearer pieces.",
              "Faster debugging — a failing test points at the broken thing instead of you bisecting by hand.",
            ] },
            { type: "h", text: "The testing pyramid" },
            { type: "p", text: "Not all tests cost the same. The pyramid is a guideline for the mix: lots of cheap, fast tests at the bottom; a few expensive, slow ones at the top." },
            { type: "steps", title: "From base to tip", items: [
              { label: "Unit tests (lots)", detail: "Test one function or module in isolation. Milliseconds to run, easy to write, pinpoint failures. The bulk of your tests — e.g. 'formatPrice(1999) returns $19.99'." },
              { label: "Integration tests (some)", detail: "Test a few pieces working together — a component with its hooks, an API route with a test database. Slower, but they catch the bugs that live in the seams between units." },
              { label: "End-to-end tests (few)", detail: "Drive the whole app in a real browser like a user would: load the page, click, type, assert. Slowest and most brittle, but the only thing that proves the actual app works. Reserve them for critical flows — signup, checkout, login." },
            ] },
            { type: "flip", title: "Which kind of test? Tap to check", cards: [
              { front: "Does this date-formatting function handle leap years?", back: "Unit test — a pure function, one input → one output. Fast and tiny." },
              { front: "Does submitting the signup form actually create an account and log the user in?", back: "End-to-end test — it spans the form, the API, the database, and the redirect. Worth the cost because it's a critical path." },
              { front: "Does the <Cart> component update the total when an item's quantity changes?", back: "Component / integration test (Testing Library) — render it, simulate the user changing the quantity, assert the displayed total." },
              { front: "Does GET /api/orders return only the current user's orders?", back: "Integration test — hit the route with a test DB and check the response. Bonus: it's also an authorization test." },
            ] },
            { type: "callout", variant: "tip", text: "Don't chase 100% coverage — chase confidence. Test the logic that would actually hurt if it broke (money, auth, data integrity, gnarly edge cases). Skip tests that just restate the framework or the type system." },
            { type: "callout", variant: "warn", text: "An inverted pyramid — mostly slow e2e tests, hardly any unit tests — gives you a suite that's slow, flaky, and so annoying people stop running it. Lots of fast unit tests plus a thin layer of e2e on the critical paths is the sweet spot." },
            { type: "quiz", question: "According to the testing pyramid, which type should you have the MOST of?", options: ["End-to-end tests", "Integration tests", "Unit tests", "Manual tests"], answer: 2, explanation: "Unit tests form the wide base — they're fast, cheap, and precise. Integration tests are the middle; a small number of end-to-end tests sit at the top for the critical user journeys." },
          ],
          recap: [
            "Tests buy you confidence to change code — not perfection.",
            "Pyramid: lots of unit tests, some integration, a few e2e on the critical paths.",
            "Test the logic that would hurt if it broke (money, auth, data) — chase confidence, not coverage %.",
          ],
        },
        {
          slug: "your-first-unit-test",
          title: "Your First Unit Test (Vitest / Jest)",
          summary: "Arrange–Act–Assert, describe/it/expect, matchers, and the watch loop.",
          minutes: 12,
          body: [
            { type: "p", text: "Vitest and Jest are the two go-to JavaScript test runners; their APIs are nearly identical (Vitest is the modern, Vite-native one — the examples here work in both). A test file usually sits next to the code it tests, named `thing.test.js` (or `.spec.js`)." },
            { type: "h", text: "The shape of a test" },
            { type: "code", lang: "javascript", code: `// formatPrice.js
export function formatPrice(cents) {
  return "$" + (cents / 100).toFixed(2);
}` },
            { type: "code", lang: "javascript", code: `// formatPrice.test.js
import { describe, it, expect } from "vitest";
import { formatPrice } from "./formatPrice";

describe("formatPrice", () => {
  it("formats whole dollars", () => {
    // Arrange
    const cents = 2500;
    // Act
    const result = formatPrice(cents);
    // Assert
    expect(result).toBe("$25.00");
  });

  it("rounds to two decimal places", () => {
    expect(formatPrice(1999)).toBe("$19.99");
  });

  it("handles zero", () => {
    expect(formatPrice(0)).toBe("$0.00");
  });
});` },
            { type: "list", items: [
              "`describe(name, fn)` — groups related tests. Optional, but keeps the output tidy.",
              "`it(name, fn)` (alias `test`) — one test case. The name should read as a sentence: 'it rounds to two decimal places'.",
              "`expect(value)` — wraps the value you got; chain a matcher to state what you expected.",
              "Arrange–Act–Assert — set up inputs, run the thing, then check the output. Keeping those three steps visible makes a test easy to read.",
            ] },
            { type: "h", text: "Common matchers" },
            { type: "code", lang: "javascript", code: `expect(x).toBe(3);                  // strict === (primitives, same reference)
expect(obj).toEqual({ a: 1 });      // deep value equality (objects/arrays)
expect(arr).toContain("b");         // array/string includes
expect(value).toBeTruthy();         // also: toBeFalsy / toBeNull / toBeUndefined
expect(fn).toThrow();               // calling fn throws (pass it as a function!)
expect(mockFn).toHaveBeenCalledWith("hi");
await expect(promise).resolves.toBe(42);` },
            { type: "p", text: "Run them with `npx vitest` (or `npm test` once it's wired up). In watch mode it re-runs only the affected tests every time you save — a tight green/red loop you keep open while coding." },
            { type: "try", label: "Predict it", lang: "javascript", prompt: `function add(a, b) { return a + b; }

it("adds", () => {
  expect(add(2, "3")).toBe(5);
});`, question: "Does this test pass or fail, and why?", reveal: "It fails. `2 + \"3\"` is string concatenation in JavaScript → `\"23\"`, not `5`. The test correctly catches that `add` doesn't guard its input types — the failure output reads `Expected: 5  /  Received: \"23\"`, which is exactly the kind of bug tests exist to surface." },
            { type: "callout", variant: "tip", text: "Write the test name first, as the behaviour you want ('it returns an empty array when the input is empty'). It clarifies what you're actually building before you write a line of implementation." },
            { type: "quiz", question: "What does 'Arrange–Act–Assert' describe?", options: ["The three people who must approve a test", "A three-phase structure for a test: set up inputs, run the code, check the result", "Three required matchers", "The order to write your CSS"], answer: 1, explanation: "It's the canonical shape of a unit test — Arrange the inputs/state, Act by calling the thing under test, Assert that the output matches expectations. Keeping the phases distinct makes tests readable." },
          ],
        },
        {
          slug: "component-and-e2e-tests",
          level: "Intermediate",
          title: "Component Tests & a Smoke of End-to-End",
          summary: "Testing Library's user-centric approach, plus driving a real browser with Playwright.",
          minutes: 13,
          body: [
            { type: "p", text: "Once you're past pure functions, you'll want to test UI. Two layers matter: component tests (render a component in a fake DOM, interact with it, assert) and end-to-end tests (drive the whole running app in a real browser)." },
            { type: "h", text: "Component tests with Testing Library" },
            { type: "p", text: "Testing Library's core idea: test your UI the way a user experiences it, not the way it's implemented. Don't poke at component internals or CSS classes — find elements by what's on screen (their role, label, text), interact like a user (click, type), and assert on what the user would see. Tests written this way survive refactors and catch real breakage." },
            { type: "code", lang: "javascript", code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./Counter";

it("increments when the button is clicked", async () => {
  render(<Counter />);

  // find by what the user sees, not by class or id
  expect(screen.getByText("Count: 0")).toBeInTheDocument();

  await userEvent.click(screen.getByRole("button", { name: /increment/i }));

  expect(screen.getByText("Count: 1")).toBeInTheDocument();
});` },
            { type: "list", items: [
              "`render(<Component />)` mounts it into a jsdom (a JS implementation of the DOM — no real browser needed).",
              "`screen.getByRole('button', { name: /save/i })` is the preferred query — roles + accessible names are exactly what assistive tech uses, so testing this way nudges your markup toward being accessible.",
              "`getBy…` throws if not found (assertion built in); `queryBy…` returns null (use it to assert absence); `findBy…` waits (for async UI).",
              "`userEvent` simulates real interactions (focus, key presses, clicks) more faithfully than firing raw DOM events.",
            ] },
            { type: "callout", variant: "warn", text: "Smell test: if your test breaks when you rename a CSS class or restructure a div — but the app still works for users — your test is coupled to implementation. Query by role/label/text instead, and it'll only fail when something users actually care about changes." },
            { type: "h", text: "A smoke of end-to-end with Playwright" },
            { type: "p", text: "End-to-end (e2e) tools — Playwright, Cypress — launch a real browser, navigate your running app, and act like a user across whole flows. More setup and slower to run, but they catch integration bugs nothing else does." },
            { type: "code", lang: "javascript", code: `import { test, expect } from "@playwright/test";

test("a visitor can sign up and land on the dashboard", async ({ page }) => {
  await page.goto("http://localhost:3000/signup");

  await page.getByLabel("Email").fill("ada@example.com");
  await page.getByLabel("Password").fill("s3cret-pass!");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page).toHaveURL("http://localhost:3000/dashboard");
  await expect(page.getByRole("heading", { name: "Welcome, Ada" })).toBeVisible();
});` },
            { type: "steps", title: "How an e2e test runs", items: [
              { label: "Start the app", detail: "The test (or your config) spins up the real app — `npm run dev` or a production build — at a known URL." },
              { label: "Launch a browser", detail: "Playwright opens a real Chromium/Firefox/WebKit, optionally headless (no visible window) for CI." },
              { label: "Act like a user", detail: "`page.goto` to navigate, `getByRole`/`getByLabel` to find things, `.click()` / `.fill()` to interact. Playwright auto-waits for elements to appear and be actionable — far less flakiness than manual sleeps." },
              { label: "Assert on what's visible", detail: "Check the URL, headings, text, that an element is visible. If the real app is broken anywhere in the chain — frontend, API, DB — this fails." },
              { label: "Run a few of these, in CI", detail: "Cover the handful of flows that must never break. Run them on every push so a regression is caught before it ships." },
            ] },
            { type: "callout", variant: "tip", text: "A practical mix: unit-test your logic, component-test the tricky interactive UI, and write maybe 3–10 e2e tests for the flows that would lose you users or money if they broke. That's plenty for most apps." },
            { type: "quiz", question: "Why does Testing Library push you to query elements by role and visible text instead of by CSS class or test id?", options: ["CSS classes are slower to query", "It's the only way that works in jsdom", "It tests the UI the way a user (and assistive tech) actually perceives it, so tests catch real breakage and survive refactors", "Test ids aren't allowed in React"], answer: 2, explanation: "Querying by role/label/text mirrors how users and screen readers find things. Tests stay meaningful through refactors and only fail when user-facing behaviour actually changes — and it nudges your markup toward being accessible." },
          ],
        },
      ],
    },
    {
      slug: "runner-and-ui-testing",
      title: "Test-Runner Depth & UI Testing",
      summary: "Mocks, fake timers, snapshots, and testing UI the way users use it.",
      level: "Intermediate",
      lessons: [
        {
          slug: "test-runner-depth",
          title: "Test-Runner Depth: Mocks, Fake Timers, Snapshots, Coverage",
          summary: "Replace dependencies, control time, snapshot wisely, and watch what's actually tested.",
          minutes: 13,
          level: "Intermediate",
          body: [
            { type: "p", text: "Once your test count grows, four runner features make the difference between fast/honest tests and slow/flaky ones: mocks, fake timers, snapshots, and coverage." },
            { type: "h", text: "Mocks, spies & stubs" },
            { type: "code", lang: "javascript", code: `import { vi } from "vitest";

// Spy on an existing method
const spy = vi.spyOn(api, "fetchUser");
await loadUser(42);
expect(spy).toHaveBeenCalledWith(42);

// Mock a whole module
vi.mock("./email", () => ({ sendEmail: vi.fn().mockResolvedValue({ ok: true }) }));` },
            { type: "list", items: [
              "Spy — wraps the real function; you observe how it was called.",
              "Stub — replaces with a fixed return value, no real work happens.",
              "Mock — usually 'a fake function you can assert against', often used module-wide.",
              "Mock at the boundary (network, filesystem, SDKs); don't mock your own internals — that just locks tests to implementation.",
            ] },
            { type: "h", text: "Faking timers, network & modules" },
            { type: "code", lang: "javascript", code: `vi.useFakeTimers();
schedule(() => done(), 5000);
vi.advanceTimersByTime(5000);    // fast-forward instead of waiting
expect(done).toHaveBeenCalled();
vi.useRealTimers();` },
            { type: "p", text: "For network, MSW (Mock Service Worker) intercepts `fetch` calls — your code remains unchanged, the test controls the response. Way more realistic than mocking your own fetch wrapper." },
            { type: "h", text: "Snapshot testing — sparingly" },
            { type: "code", lang: "javascript", code: `expect(invoice).toMatchInlineSnapshot(\`
  {
    "items": 3,
    "subtotal": 4500,
    "tax": 360,
    "total": 4860,
  }
\`)` },
            { type: "callout", variant: "warn", text: "Snapshots are easy to update — too easy. They quickly turn into 'whatever the code produces' instead of 'what we expect'. Use for STABLE data (parser output, formatted numbers), not for sprawling UI trees that change with every prop tweak." },
            { type: "h", text: "Coverage" },
            { type: "list", items: [
              "Coverage reports show which lines/branches your tests touched — `vitest --coverage`.",
              "Don't chase 100%. Aim 'every branch in the load-bearing logic has a test'. The last 10% is often pure ceremony.",
              "Useful as a SAFETY NET (a PR can't drop coverage by 5%), not as a goal.",
            ] },
            { type: "quiz", question: "Why prefer MSW over mocking your own fetch wrapper in tests?", options: ["MSW is faster", "MSW intercepts at the network layer — your real code (including its fetch wrapper) runs unchanged, so the test verifies end-to-end behaviour, not a faked seam", "fetch wrappers don't work in tests", "It's required by Vitest"], answer: 1, explanation: "Mocking your own internals tightly couples tests to implementation. MSW replaces the OUTSIDE world (the HTTP response), letting your real fetch/parsing/error-handling run — closer to a real bug, less to rewrite when you refactor." },
          ],
        },
        {
          slug: "ui-testing",
          title: "UI Testing: Queries, Forms, Async UI, A11y, Visual Regression",
          summary: "Testing Library patterns, form & async testing, accessibility checks, screenshot diffs.",
          minutes: 14,
          level: "Intermediate",
          body: [
            { type: "p", text: "UI tests are where most teams get stuck — too brittle, too slow, or too many. The fix: test like a user, and skip the implementation details." },
            { type: "h", text: "Queries: the order that matters" },
            { type: "list", items: [
              "`getByRole('button', { name: /save/i })` — preferred. Mirrors how assistive tech finds things.",
              "`getByLabelText('Email')`, `getByPlaceholderText`, `getByText` — also strong.",
              "`getByTestId` — a fallback, only when the user-visible options don't fit. Don't lead with it.",
              "`queryBy*` returns null (use for asserting absence). `findBy*` waits (for async UI).",
            ] },
            { type: "h", text: "Forms" },
            { type: "code", lang: "javascript", code: `import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

it("submits valid signup", async () => {
  const onSubmit = vi.fn();
  render(<Signup onSubmit={onSubmit} />);

  await userEvent.type(screen.getByLabelText(/email/i), "ada@example.com");
  await userEvent.type(screen.getByLabelText(/password/i), "s3cret-pass!");
  await userEvent.click(screen.getByRole("button", { name: /create account/i }));

  expect(onSubmit).toHaveBeenCalledWith({ email: "ada@example.com", password: "s3cret-pass!" });
});` },
            { type: "h", text: "Async UI" },
            { type: "code", lang: "javascript", code: `it("shows posts after fetch", async () => {
  render(<Posts />);
  expect(screen.getByText(/loading/i)).toBeInTheDocument();

  // findBy*  WAITS for the element to appear — no manual setTimeout
  expect(await screen.findByText(/first post/i)).toBeInTheDocument();
});` },
            { type: "h", text: "Accessibility assertions" },
            { type: "code", lang: "javascript", code: `import { axe } from "vitest-axe";

it("has no obvious a11y violations", async () => {
  const { container } = render(<Page />);
  expect(await axe(container)).toHaveNoViolations();
});` },
            { type: "p", text: "`axe` runs the same checks as the Issues tab in Chrome — missing labels, contrast issues, ARIA misuse. Adding it as one assertion per page is a huge baseline." },
            { type: "h", text: "Visual regression (briefly)" },
            { type: "p", text: "Tools like Chromatic, Percy, or Playwright's screenshot diffs catch 'this component looks different now' — useful for design-system libraries and high-stakes pages. They're noisy on dynamic content and slow on huge suites; reserve for the parts that matter visually." },
            { type: "callout", variant: "tip", text: "If a test breaks when you rename a CSS class or move a `<div>`, your test is coupled to implementation. Replace selectors with role/label/text queries and it'll only fail when something users actually care about changes." },
            { type: "quiz", question: "Why is `findByText` better than a manual `setTimeout` when waiting for async UI?", options: ["It's typed", "It waits up to a configurable timeout and resolves AS SOON AS the element appears — fast on green tests, no flake on slow runs", "It works in production", "It uses fake timers"], answer: 1, explanation: "Fixed `setTimeout(1000)` is the slow case AND a flake source: too short → flaky, too long → wasted time on every run. `findBy*` polls until found, capped by a sensible timeout — fast and reliable." },
          ],
        },
      ],
    },
    {
      slug: "e2e-and-workflow",
      title: "End-to-End & Testing in the Workflow",
      summary: "Drive real browsers, control flake, and make tests part of how you ship.",
      level: "Advanced",
      lessons: [
        {
          slug: "end-to-end",
          title: "End-to-End: Playwright Patterns, Auth State, Mocking, Flake Control",
          summary: "Real-browser tests that don't make you hate tests.",
          minutes: 15,
          level: "Advanced",
          body: [
            { type: "p", text: "E2E tests catch bugs nothing else does — and become flaky/slow if you're not careful. A handful of patterns from Playwright (Cypress' approach is similar) keep them sharp." },
            { type: "h", text: "Playwright vs Cypress, in one line" },
            { type: "list", items: [
              "Playwright — multi-browser (Chromium/Firefox/WebKit), runs in parallel, real network, great auto-waiting. The current default.",
              "Cypress — long the popular choice; great DX and time-travel UI; single browser at a time; commonly used in solo-team scenarios.",
              "If starting today on a new project, Playwright. Move from Cypress when its limitations bite, not for fashion.",
            ] },
            { type: "h", text: "Fixtures: shared setup without flake" },
            { type: "code", lang: "javascript", code: `// playwright/fixtures.ts
import { test as base } from "@playwright/test";

export const test = base.extend<{ loggedInPage: Page }>({
  loggedInPage: async ({ page }, use) => {
    await page.goto("/login");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Password").fill("test-pass");
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.waitForURL("/dashboard");
    await use(page);
  },
});

// in your test
test("can create a post", async ({ loggedInPage }) => {
  await loggedInPage.goto("/posts/new");
  // ...
});` },
            { type: "h", text: "Auth state: log in once, reuse" },
            { type: "code", lang: "javascript", code: `// global-setup.ts — runs once before all tests
import { chromium } from "@playwright/test";

export default async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto("/login");
  // ...log in...
  await page.context().storageState({ path: "playwright/.auth/user.json" });
  await browser.close();
};

// playwright.config.ts
use: { storageState: "playwright/.auth/user.json" }` },
            { type: "p", text: "Don't log in on every test — log in ONCE, save the cookies/localStorage to a file, replay it. Tests start already-authenticated; suite runs in a fraction of the time." },
            { type: "h", text: "Network interception & mocking" },
            { type: "code", lang: "javascript", code: `test("handles empty state", async ({ page }) => {
  await page.route("**/api/posts", (route) => route.fulfill({ json: [] }));
  await page.goto("/");
  await expect(page.getByText("No posts yet")).toBeVisible();
});` },
            { type: "h", text: "Parallelism, retries & flake control" },
            { type: "list", items: [
              "Run tests in parallel — Playwright spawns workers by default. Make sure each test is independent (no shared DB rows, no global state).",
              "Retries: 1–2 retries in CI catch genuine flakes without hiding real regressions. Tag persistently-flaky tests `test.fixme` until fixed.",
              "Use `expect(...).toPass()` for retry-with-backoff at the assertion level (perfect for eventually-consistent UIs).",
              "Trace files (`--trace on`) record clicks, screenshots, network — review failures in the Trace Viewer instead of guessing.",
            ] },
            { type: "callout", variant: "tip", text: "A flaky test in CI is worse than no test — it teaches the team to ignore red. Be ruthless: fix flakes the day they show up. The usual culprits are missing waits (use auto-waiting helpers), test-to-test state leak (clean the DB), and timing assumptions (avoid hard sleeps)." },
            { type: "quiz", question: "Why log in once via storageState instead of logging in at the start of each E2E test?", options: ["Storing creds is more secure", "Logging in is slow and the same every time — running it once and reusing the cookie/localStorage cuts suite time massively and removes a flake source", "It's required by Playwright", "Logins don't work in CI otherwise"], answer: 1, explanation: "Login is overhead, not the thing you're testing. Doing it once, snapshotting the auth state, and starting every test already-logged-in keeps suites fast and avoids the login form being a single point of flake." },
          ],
        },
        {
          slug: "testing-in-the-workflow",
          title: "Testing in the Workflow: TDD, CI, API/DB Tests, Contracts",
          summary: "Make tests part of how the team ships — TDD, CI gates, real DB tests, and API contracts.",
          minutes: 13,
          level: "Advanced",
          body: [
            { type: "p", text: "Tests pay off most when they're woven into how you work, not bolted on at the end. Four practices change the texture of a project." },
            { type: "h", text: "TDD: red → green → refactor" },
            { type: "list", items: [
              "Write the failing test first (red). It locks in the spec in a precise way.",
              "Write the smallest code that makes it pass (green). Don't gold-plate.",
              "Refactor with the test as a net. Names, structure, dedupe — green stays green.",
              "Not religion — a tool. Reach for it on logic-heavy code; less useful for layout polish.",
            ] },
            { type: "h", text: "Tests in CI on every PR" },
            { type: "code", lang: "yaml", code: `# .github/workflows/test.yml
name: Test
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: postgres }
        ports: ['5432:5432']
        options: --health-cmd pg_isready --health-interval 5s
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '24', cache: 'npm' }
      - run: npm ci
      - run: npm run db:migrate
        env: { DATABASE_URL: postgres://postgres:postgres@localhost/test }
      - run: npm test -- --coverage
      - uses: actions/upload-artifact@v4
        with: { name: coverage, path: coverage/ }` },
            { type: "p", text: "Combine with branch protection: require this job to pass before merge. Now broken code can't reach main." },
            { type: "h", text: "Testing API routes & databases" },
            { type: "code", lang: "javascript", code: `import request from "supertest";
import { app } from "../app";
import { db } from "../db";

beforeEach(async () => { await db.query("TRUNCATE TABLE users CASCADE"); });

it("POST /users creates and returns a user", async () => {
  const res = await request(app).post("/users").send({ email: "a@b.com" });
  expect(res.status).toBe(201);
  expect(res.body).toEqual({ id: expect.any(String), email: "a@b.com" });

  const rows = await db.query("SELECT email FROM users");
  expect(rows.rows).toEqual([{ email: "a@b.com" }]);
});` },
            { type: "list", items: [
              "Run against a REAL Postgres (in CI: services: postgres) — testcontainers / docker-compose locally. SQLite-in-memory lies about your real schema.",
              "Truncate (or transaction-rollback) between tests for isolation.",
              "Combine with MSW or Nock for upstream mocking; the DB is real, external APIs are mocked.",
            ] },
            { type: "h", text: "Contract & integration testing" },
            { type: "p", text: "When client and server are separate codebases, contract tests pin the shape of the API. Pact records the consumer's expectations; the provider runs them and fails if it ever breaks the contract. Cheaper than a flood of end-to-end tests, broader than unit tests, perfect for microservice boundaries." },
            { type: "callout", variant: "tip", text: "A test suite earns its keep when it (1) blocks broken PRs, (2) runs in under a few minutes, (3) gives you confidence to refactor. If yours doesn't, prune flaky tests, parallelize, and put real ROI on the ones that stay." },
            { type: "quiz", question: "Your API tests use an in-memory SQLite even though prod is Postgres. What's the risk?", options: ["SQLite is slower", "SQL dialects and constraints differ — tests can pass on SQLite while the SAME query fails on Postgres in production (or vice versa). Run tests against the real engine.", "It's harder to set up", "There's no risk"], answer: 1, explanation: "Different engines have different SQL — case sensitivity, JSON support, constraints, locking, returning clauses. Tests that 'work' on SQLite but break on Postgres are a notorious source of silent bugs. Run tests against your actual DB engine in CI." },
          ],
        },
      ],
    },
  ],
};

export const tracks: Track[] = [
  // Core language & framework tracks
  htmlCss,
  javascript,
  typescript,
  react,
  nodejs,
  python,
  sql,
  // Supporting cross-cutting skills
  commandLineGit,
  browserDevtools,
  apisHttp,
  auth,
  deployment,
  testing,
];

/** Language/framework tracks. */
export const coreTracks: Track[] = tracks.filter((t) => t.category !== "supporting");
/** Cross-cutting skill tracks shown in the picture-side of the roadmap. */
export const supportingTracks: Track[] = tracks.filter((t) => t.category === "supporting");

/* --------------------------------------------------------------------- */
/* Hands-on projects                                                       */
/* One project per track. The point isn't to follow a tutorial — it's to   */
/* prove you can do it. Each project has acceptance criteria you can       */
/* check yourself against. Attach them to tracks via tracks.forEach below. */
/* --------------------------------------------------------------------- */

const projectsByTrack: Record<string, Project[]> = {
  "html-css": [{
    slug: "personal-landing-page",
    title: "Personal Landing Page",
    summary: "A one-page intro about you, no framework.",
    level: "Basics",
    brief: "Build a single-page personal site using only HTML and CSS. Hero with your name and tagline, a short bio, a 'what I'm learning' section, and a contact line. No JavaScript, no frameworks — this is about HTML structure and CSS layout.",
    criteria: [
      "Uses semantic landmarks (`<header>`, `<main>`, `<footer>`) — no `<div>` soup",
      "Looks good on a 360px phone and a 1440px laptop (responsive)",
      "Body text passes WCAG AA contrast against the background (check in DevTools)",
      "Uses Flexbox or Grid for layout (no floats, no tables for layout)",
      "Has a focus ring on every link/button (don't remove `outline` without replacing it)",
      "Loads with zero console errors and validates at validator.w3.org",
    ],
    stretch: [
      "Light/dark mode toggle using CSS custom properties + a `data-theme` attribute",
      "A subtle hover/focus animation on links (`transition` + `transform`)",
      "Deploy it to Vercel or Netlify with a custom domain (or the free one)",
    ],
    starter: "Just `index.html` and `styles.css` next to each other. No tooling required.",
  }],
  javascript: [{
    slug: "quiz-game",
    title: "Vanilla JS Quiz Game",
    summary: "A multi-question quiz with score, restart, and a leaderboard in localStorage.",
    level: "Intermediate",
    brief: "Build a single-page quiz app in vanilla JavaScript — no framework. Render the next question on each click, track score, show a results screen at the end, and persist a high-score table in localStorage. The point is wiring DOM, events, state, and storage together yourself.",
    criteria: [
      "Questions live as an array of objects (`{ question, options, answer }`) — easy to edit",
      "Selecting an option shows whether it was right, then moves to the next",
      "End screen shows score (e.g. 7/10) and a 'Play again' button that resets state",
      "Top 5 scores persist in `localStorage` across reloads, with timestamps",
      "Keyboard accessible: Tab between options, Enter to confirm",
      "No global variables; state lives in one object you mutate via a few helpers",
    ],
    stretch: [
      "Timer per question; running out auto-submits as wrong",
      "Categories — let the user pick a topic before starting",
      "Animate score-bar growth as you go",
    ],
    starter: "An `index.html`, `styles.css`, and `app.js`. Add `defer` to the script tag.",
  }],
  typescript: [{
    slug: "typed-todo-app",
    title: "Typed Todo App (Vite + TypeScript)",
    summary: "A todo list with strict TypeScript, discriminated unions for filters, and `unknown` for storage.",
    level: "Intermediate",
    brief: "Build a small todo app with Vite + TS. Use TypeScript seriously: discriminated unions for filter state, `unknown`-typed reads from localStorage validated before use, and zero `any`. The point is feeling the difference strict TS makes.",
    criteria: [
      "`npm create vite@latest` with the vanilla-ts template",
      "`strict: true` plus `noUncheckedIndexedAccess`; no `any` anywhere (`@typescript-eslint/no-explicit-any` on)",
      "A `Filter = 'all' | 'active' | 'done'` union drives the visible items",
      "Loading from `localStorage` reads `unknown` and uses a type predicate or Zod to validate before trusting",
      "All DOM queries are typed (`document.querySelector<HTMLInputElement>('#new')`)",
      "ESLint + Prettier configured and clean",
    ],
    stretch: [
      "Add Zod for the storage schema; derive the Todo type from it",
      "Optimistic updates with a tiny `useEffect`-style observer pattern",
    ],
    starter: "`npm create vite@latest todo -- --template vanilla-ts`, then start replacing.",
  }],
  react: [{
    slug: "react-todo-with-persistence",
    title: "Todo List with Persistence",
    summary: "Todos with filter routes, persisted state, and a custom hook for storage.",
    level: "Intermediate",
    brief: "Build a TodoMVC-style app with React Router, persistence to localStorage via a custom `useLocalStorage` hook, and routed filter views (`/`, `/active`, `/completed`). The point is composing hooks, splitting state, and using the URL as state.",
    criteria: [
      "A custom `useLocalStorage<T>` hook handles all read/write",
      "Filter is driven by the URL (`useParams` or query string) — refreshing keeps the view",
      "Adding/toggling/deleting is keyboard-accessible (Tab + Enter, no mouse-only)",
      "Empty state, list state, and 'all done' state each render clearly",
      "No global state library; everything is `useState` + the custom hook + URL",
      "Production build (`npm run build`) ships under 100 KB gzipped",
    ],
    stretch: [
      "Drag to reorder with `@dnd-kit/core`",
      "Multi-user via Supabase or a tiny backend — same UI, real storage",
    ],
    starter: "`npm create vite@latest todo -- --template react-ts`, plus `npm i react-router`.",
  }],
  nodejs: [{
    slug: "notes-rest-api",
    title: "REST API for a Notes App",
    summary: "Express + Postgres, typed with Zod, with proper status codes and pagination.",
    level: "Intermediate",
    brief: "Build a REST API for notes: list, get one, create, update, delete. Persist to Postgres (Neon or local), validate every body with Zod, return the right status codes, and paginate the list endpoint. No auth yet — that's the Auth track's project.",
    criteria: [
      "`GET /notes?limit=20&cursor=...` paginates cursor-style",
      "`POST /notes` validates with Zod; rejects bad input with 422 and a field-by-field error",
      "`GET /notes/:id` returns 404 when missing (not 200 with null)",
      "`DELETE /notes/:id` returns 204 with no body",
      "Migrations run via Prisma/Drizzle/node-pg-migrate — schema lives in git",
      "A passing smoke test with Vitest + Supertest covering each route",
    ],
    stretch: [
      "Add `?q=` full-text search using Postgres `tsvector`",
      "Rate limit `POST` per IP with `express-rate-limit`",
    ],
    starter: "Express 5 + `pg` (or Prisma) + Zod + Vitest. Neon's free tier for the DB.",
  }],
  python: [{
    slug: "fastapi-bookmarks",
    title: "FastAPI Bookmarks Service",
    summary: "A typed JSON API with auto-generated OpenAPI docs.",
    level: "Intermediate",
    brief: "Build a FastAPI service that stores bookmarks (url, title, tags). Use Pydantic models for input/output, SQLModel for persistence, and let FastAPI generate the OpenAPI docs at `/docs`. Bonus: write pytest tests against an in-process app.",
    criteria: [
      "`uv init` + `uv add fastapi sqlmodel psycopg[binary] pytest httpx`",
      "Pydantic input/output models (`BookmarkIn`, `BookmarkOut`) — don't return raw DB rows",
      "Endpoints: list (with `?tag=` filter), create, update, delete",
      "Auto-generated docs at `/docs` render correctly with examples",
      "pytest suite uses `TestClient` and a per-test SQLite or Postgres fixture",
      "Type checker (`mypy` or `pyright`) clean",
    ],
    stretch: [
      "Add a `POST /bookmarks/import` that reads Chrome's bookmarks HTML export",
      "Deploy to Vercel (Python on Fluid Compute) or Render",
    ],
    starter: "`uv init`, FastAPI app in `app/main.py`, SQLModel for storage.",
  }],
  sql: [{
    slug: "library-database",
    title: "Library Database",
    summary: "Design and query a small library schema — books, members, loans.",
    level: "Intermediate",
    brief: "Design a normalized schema for a tiny library (books, authors, members, loans), seed it with realistic data, and write the queries any librarian would need. The whole project lives in `schema.sql` + `seed.sql` + `queries.sql` you can run from psql.",
    criteria: [
      "Tables: `authors`, `books`, `members`, `loans` — all with sensible PRIMARY KEYS and FOREIGN KEYS",
      "Many-to-many: `book_authors` (a book can have multiple authors)",
      "Constraints — a book can't be loaned to two members at once; `returned_at >= loaned_at`",
      "Seed at least 20 books, 10 members, 30 historical loans",
      "Queries: top 5 most-borrowed books; books currently overdue; per-member loan counts",
      "An index on `loans(member_id, returned_at)` that makes the overdue query plan look reasonable in `EXPLAIN`",
    ],
    stretch: [
      "Add `holds` (book reservations) with a trigger that promotes the next hold when a book is returned",
      "Write the same queries in an ORM (Prisma, Drizzle, SQLAlchemy) for comparison",
    ],
    starter: "Local Postgres (or Neon). Three .sql files in a folder, run in order.",
  }],
  "command-line-git": [{
    slug: "open-source-pr",
    title: "Open a Real Pull Request",
    summary: "Fork, fix, push, PR — to a real open source project.",
    level: "Intermediate",
    brief: "Find a small open-source project on GitHub with a 'good first issue', fork it, fix the issue on a branch, push to your fork, and open a pull request. The point is going through the WHOLE collaboration loop — not the size of the change.",
    criteria: [
      "Forked the repo and cloned your fork; added the original as `upstream`",
      "Made the change on a new branch (`fix/...` or `docs/...`), NOT on `main`",
      "Wrote a clear commit message that says what & why (imperative tense)",
      "Pushed the branch to your fork and opened a PR against `upstream/main`",
      "PR description follows the project's template (if any), links the issue",
      "Responded to review comments — even 'thanks!' counts. If they merged it: great. If they declined: also great, you went through the loop.",
    ],
    stretch: [
      "Find a typo or doc fix in a project you actually use",
      "Squash your commits before requesting review (`git rebase -i`)",
    ],
    starter: "GitHub → Explore → 'good first issue' label. Pick a project in a language you know.",
  }],
  "browser-devtools": [{
    slug: "audit-and-fix-slow-page",
    title: "Audit a Slow Page",
    summary: "Pick any page, run Lighthouse, find the worst metric, fix it.",
    level: "Intermediate",
    brief: "Pick a real production page (your own portfolio, a side project, or a public site you don't mind diagnosing). Run a Lighthouse audit. Pick the worst Core Web Vital, find the root cause in the Performance + Network panels, and write up the fix — even if you can't ship it.",
    criteria: [
      "Lighthouse report saved as PDF/screenshot, BEFORE numbers recorded",
      "Identified worst metric (LCP, CLS, or INP) and a specific cause from the Performance trace",
      "A 1-page writeup: 'Problem: ...; Cause: ...; Fix: ...; Expected impact: ...'",
      "If it's your own site: AFTER numbers show measurable improvement",
      "Used the Coverage tab to find at least one piece of unused CSS or JS",
      "Used Network throttling to feel what the page is like on Slow 3G",
    ],
    stretch: [
      "Use the web-vitals npm package to capture real-user data from your live site",
      "Repeat on mobile emulation; compare desktop vs mobile bottlenecks",
    ],
    starter: "Chrome/Edge DevTools → Lighthouse. Pick a heavy page on purpose.",
  }],
  "apis-http": [{
    slug: "github-repo-browser",
    title: "GitHub Repo Browser",
    summary: "A static page that calls GitHub's API with fetch, handles errors, and paginates.",
    level: "Intermediate",
    brief: "Build a single-page app that takes a GitHub username and shows their repos. Use `fetch` directly (no SDK), paginate, handle the rate limit gracefully, and show clear error states. The point is the API mechanics, not the UI.",
    criteria: [
      "Calls `https://api.github.com/users/{user}/repos` correctly",
      "Handles every status code: 200 (render), 404 (clear 'not found'), 403 (rate-limited — show retry-after), 5xx (generic error)",
      "Paginates using the `Link` header — fetches next page on 'Load more'",
      "Loading state shows a spinner; empty state shows 'no public repos'",
      "Sends `Accept: application/vnd.github+json` (proper API client)",
      "Never blocks the UI thread; all fetches are awaited and errors caught",
    ],
    stretch: [
      "Add auth — let the user paste a personal access token for higher rate limits",
      "Cache responses in `sessionStorage` for the back-button experience",
    ],
    starter: "Plain HTML + JS, or Vite-vanilla-ts. No framework needed.",
  }],
  auth: [{
    slug: "add-auth-to-notes",
    title: "Add Auth to the Notes API",
    summary: "Bolt real authentication onto the Node.js notes API: signup, login, 'sign in with Google'.",
    level: "Advanced",
    brief: "Take the notes API you built in the Node.js project. Add real auth: email/password (hashed properly), sessions in an HttpOnly cookie, AND 'Sign in with Google' via OAuth. Then scope all `/notes` endpoints to the logged-in user. Use Auth.js / NextAuth (if Next.js) or Lucia / Auth0 / Clerk — don't hand-roll the security parts.",
    criteria: [
      "Passwords hashed with bcrypt or argon2 — plaintext NEVER stored",
      "Session token in a cookie marked `HttpOnly; Secure; SameSite=Lax`",
      "Google OAuth flow works end-to-end on `localhost`",
      "Every `/notes` endpoint returns 401 without a session and only the owner's notes when authed",
      "Sign-up, log-in, log-out flows tested in Playwright (one e2e covers them all)",
      "Rate-limited login (e.g. 10/min/IP) to slow brute-force",
    ],
    stretch: [
      "Add TOTP-based MFA (using `speakeasy` or `otpauth`)",
      "Wire 'Sign in with GitHub' alongside Google",
      "Issue passkeys via `@simplewebauthn/server`",
    ],
    starter: "Build on the Node.js notes project. Auth.js if you're on Next.js, Lucia for a custom Express setup.",
  }],
  deployment: [{
    slug: "ship-the-notes-app",
    title: "Ship the Notes App End-to-End",
    summary: "Frontend, backend, database — all deployed at real URLs, all under one custom domain.",
    level: "Advanced",
    brief: "Take the notes API and a small React frontend that uses it. Deploy: the frontend to Vercel/Netlify, the API to Render/Railway/Fly (or Vercel), and a managed Postgres (Neon/Supabase). Point a single custom domain at the frontend, with `api.yourdomain.com` for the backend. The capstone for the deployment track.",
    criteria: [
      "Frontend on a host (Vercel/Netlify) with auto-deploy from `main`",
      "Backend on a long-running host with `/health` endpoint and structured logs",
      "Managed Postgres — and migrations run automatically on each backend deploy",
      "Custom domain works with HTTPS; `http://` auto-redirects to `https://`",
      "Secrets only live in the host's env-var settings; nothing sensitive in the repo",
      "Sentry (or equivalent) catches and reports backend errors",
    ],
    stretch: [
      "Set up a preview environment per PR with its own ephemeral DB",
      "Add an uptime ping (BetterStack / UptimeRobot) that pages you on outage",
    ],
    starter: "Notes API + a small Vite-React or Next.js frontend. Free tiers are enough.",
  }],
  testing: [{
    slug: "test-the-notes-app",
    title: "Test the Notes App",
    summary: "Add unit, integration, and a smoke of end-to-end tests to the notes stack.",
    level: "Advanced",
    brief: "Take the deployed notes app and write a real test suite. Unit-test the pure logic (validation, formatting), integration-test the API routes against a real Postgres in CI, component-test the React UI, and one Playwright e2e covering 'sign up → create a note → log out → log in → still there'.",
    criteria: [
      "Unit tests with Vitest covering validation helpers, with snapshot-FREE assertions",
      "API integration tests run against a Postgres container in GitHub Actions",
      "React Testing Library tests query by role/label/text — no `getByTestId` shortcuts",
      "ONE Playwright e2e covers the happy-path signup → note → re-login flow",
      "Tests run on every PR via GitHub Actions; merging is blocked on red",
      "Coverage report uploaded as an artifact (not chasing a number; just visibility)",
    ],
    stretch: [
      "Add `axe` accessibility assertions to component tests",
      "Use Playwright's `storageState` so e2e tests reuse a logged-in session",
    ],
    starter: "Build on the deployed notes app. Vitest + Supertest + Testing Library + Playwright.",
  }],
};

// Attach projects to their tracks — single source of truth, no per-track edits.
tracks.forEach((t) => {
  const p = projectsByTrack[t.slug];
  if (p) t.projects = p;
});

/* --------------------------------------------------------------------- */
/* Glossary — beginner-friendly definitions for the jargon that trips     */
/* people up. Linked to from /glossary and the Cmd-K command palette.    */
/* --------------------------------------------------------------------- */

export type GlossaryEntry = { term: string; definition: string; aliases?: string[] };

export const glossary: GlossaryEntry[] = [
  { term: "API", definition: "Application Programming Interface — a contract a program exposes for other programs to call. On the web, usually a set of HTTP URLs that take and return JSON." },
  { term: "ARIA", definition: "Accessible Rich Internet Applications — HTML attributes (e.g. `aria-label`, `aria-expanded`) that describe meaning for assistive technology when plain HTML can't." },
  { term: "Branch", definition: "A parallel line of work in Git. `main` is the default. You create one with `git switch -c name`, commit on it, and merge it back via a pull request." },
  { term: "Build", definition: "The step that turns your source code into the optimized files that actually run in production — bundling, minifying, compiling TypeScript, etc." },
  { term: "Cache", definition: "A copy of expensive-to-fetch data kept closer to where it's used so the next read is fast. Browsers cache assets; servers cache query results; you'll cache lots of things." },
  { term: "Callback", definition: "A function you pass to another function to be called later — usually 'when this thing finishes'. Largely replaced by Promises in modern JS." },
  { term: "CDN", definition: "Content Delivery Network — many servers around the world that cache your static files so users get them from a server close to them. Cuts latency dramatically." },
  { term: "Closure", definition: "A function bundled with the variables it had access to where it was defined. That's how callbacks 'remember' state and how React hooks work." },
  { term: "Component", definition: "A reusable piece of UI in frameworks like React/Vue/Svelte — a function (or class) that takes props and returns markup. Components compose into pages." },
  { term: "Commit", definition: "A saved snapshot of your project in Git. Created with `git commit`; identified by a hash. Has a message describing what changed." },
  { term: "CORS", definition: "Cross-Origin Resource Sharing — the browser's rule that a page on origin A can only read responses from origin B if B sends explicit `Access-Control-Allow-Origin` headers." },
  { term: "DOM", definition: "Document Object Model — the browser's live, in-memory tree of your HTML. JavaScript reads and changes the DOM; CSS targets it; what's in the DOM is what's on screen." },
  { term: "DNS", definition: "Domain Name System — the internet's address book. Maps a human name (example.com) to an IP address. You configure DNS records (A, CNAME, TXT) at your registrar." },
  { term: "ESM", definition: "ECMAScript Modules — the standard `import`/`export` syntax in JavaScript. Replaces CommonJS (`require`/`module.exports`) in modern code." },
  { term: "Endpoint", definition: "One URL an API exposes, like `GET /users/42`. The API is the whole collection of its endpoints." },
  { term: "Fetch", definition: "The built-in browser function for making HTTP requests. Returns a Promise; you await it and then `.json()` the body." },
  { term: "Flexbox", definition: "A CSS layout system for arranging items in one dimension (a row or a column). The default reach for navbars, button rows, and most components." },
  { term: "Grid (CSS)", definition: "A CSS layout system for two-dimensional layouts — rows AND columns at once. The default reach for page layouts and dashboards." },
  { term: "Hash (password)", definition: "The output of a one-way function over a password (bcrypt, argon2). You store the hash, not the password; you verify by hashing the input and comparing." },
  { term: "Hooks (React)", definition: "Functions starting with `use` (`useState`, `useEffect`, your custom `use…`) that let function components carry state and side effects." },
  { term: "Hoisting", definition: "JS's behaviour of treating `var` and `function` declarations as if they were declared at the top of their scope. `let`/`const` are not really hoisted — prefer them." },
  { term: "HTTPS", definition: "HTTP over TLS — encrypted, authenticated HTTP. Required for modern browser features and basically every public site. Hosts provision certificates automatically." },
  { term: "Idempotent", definition: "An operation that has the same effect whether you do it once or many times. GET, PUT, and DELETE are idempotent; POST usually isn't (use an Idempotency-Key header for safe retries)." },
  { term: "JSON", definition: "JavaScript Object Notation — a text format for objects/arrays/primitives. The lingua franca of web APIs." },
  { term: "JWT", definition: "JSON Web Token — a signed (NOT encrypted) token carrying claims (user id, expiry). Anyone can read it; the signature proves it wasn't tampered with." },
  { term: "Middleware", definition: "A function that sits between request and handler, doing one thing (auth, logging, rate limit). Composed in a chain. Express, FastAPI, Next.js all have it." },
  { term: "Migration (DB)", definition: "A versioned, committed script that changes the database schema (add column, rename table). Run in order; the only way schema should change in production." },
  { term: "Mock", definition: "A stand-in for a real dependency in a test — a fake function or service whose behaviour you control. Mock at the boundary (network, time, filesystem), not your own internals." },
  { term: "N+1 problem", definition: "Loading a list of N items, then loading each item's related data with one query each — N+1 queries total. Fix by joining or batching (one query for everything)." },
  { term: "npm", definition: "Node Package Manager — installs JS dependencies and runs scripts from `package.json`. Alternatives: pnpm, yarn, bun." },
  { term: "OAuth", definition: "A protocol that lets your app act on a user's behalf at another service (Google, GitHub) without ever seeing their password. The Authorization Code flow with PKCE is the modern default." },
  { term: "ORM", definition: "Object-Relational Mapper — a library that lets you query a database with code instead of raw SQL (Prisma, Drizzle, SQLAlchemy). Trades some power for ergonomics and types." },
  { term: "Promise", definition: "A JS object representing a future value. It's `pending`, then `fulfilled` (with a value) or `rejected` (with an error). `await` waits for one." },
  { term: "Props", definition: "The inputs to a React component, passed as attributes in JSX. Read-only inside the component." },
  { term: "Pull request (PR)", definition: "On GitHub, a request to merge a branch into another. Where code review happens. CI runs against it; protected branches require approvals before merge." },
  { term: "Rebase", definition: "Replays your branch's commits on top of another branch, producing a linear history. Great for tidying your own branch before a PR. Don't rebase shared branches." },
  { term: "REST", definition: "A style of API where you act on 'resources' (nouns) via HTTP methods: GET /users, POST /users, GET /users/42, DELETE /users/42." },
  { term: "Salt", definition: "Random data mixed into a password before hashing. Different salt per password → identical passwords get different hashes → rainbow tables become useless. Good libraries salt for you." },
  { term: "Serverless", definition: "A runtime where you write functions and the platform handles servers, scaling, and idle time. Vercel Functions, AWS Lambda. Pay per use; cold starts can apply." },
  { term: "SPA", definition: "Single-Page Application — the server sends one HTML shell + JS, which then renders everything client-side. React/Vue/Svelte apps are typically SPAs." },
  { term: "SSR", definition: "Server-Side Rendering — generating HTML on the server per request. Faster first paint, better SEO than a pure SPA. Next.js, Remix, SvelteKit do this by default." },
  { term: "Stateless", definition: "An HTTP request that includes everything needed to handle it — no dependence on prior requests. HTTP itself is stateless; sessions/cookies add state on top." },
  { term: "Transpile", definition: "Translate code from one language to another at the same abstraction level — TypeScript → JavaScript, modern JS → older JS. The build does this." },
  { term: "TypeScript", definition: "JavaScript with optional type annotations checked at compile time. Erased at runtime. Catches a huge class of bugs in big codebases." },
  { term: "Webhook", definition: "An API CALLING you instead of the other way around. You register a URL; the provider POSTs to it when an event happens (payment succeeded, PR merged, etc.). Verify signatures." },
  { term: "XSS", definition: "Cross-Site Scripting — an attacker gets your page to run JS they wrote (usually by sneaking it into rendered user content). Defended by escaping output and using HttpOnly cookies for auth tokens." },
];

export function getTrack(slug: string): Track | undefined {
  return tracks.find((t) => t.slug === slug);
}

export function getLesson(trackSlug: string, lessonSlug: string) {
  const track = getTrack(trackSlug);
  if (!track) return undefined;
  // Flatten all lessons across modules so prev/next walks the whole track,
  // crossing module boundaries naturally.
  const flat = track.modules.flatMap((m) => m.lessons.map((l) => ({ module: m, lesson: l })));
  const idx = flat.findIndex((e) => e.lesson.slug === lessonSlug);
  if (idx === -1) return undefined;
  const { module: mod, lesson } = flat[idx];
  const prevEntry = idx > 0 ? flat[idx - 1] : undefined;
  const nextEntry = idx < flat.length - 1 ? flat[idx + 1] : undefined;
  return {
    track,
    module: mod,
    lesson,
    prev: prevEntry?.lesson,
    next: nextEntry?.lesson,
    prevModule: prevEntry?.module,
    nextModule: nextEntry?.module,
  };
}

export function lessonCount(track: Track): number {
  return track.modules.reduce((sum, m) => sum + m.lessons.length, 0);
}

/** Pull a single quiz block (and its containing lesson) given an id from learning-state.
 *  ids look like `quiz:track/lesson#N`. */
export function getQuizById(id: string):
  | {
      trackSlug: string;
      lessonSlug: string;
      lessonTitle: string;
      trackTitle: string;
      quiz: Extract<Block, { type: "quiz" }>;
    }
  | undefined {
  const m = /^quiz:([^/]+)\/([^#]+)#(\d+)$/.exec(id);
  if (!m) return undefined;
  const [, trackSlug, lessonSlug, idxStr] = m;
  const found = getLesson(trackSlug, lessonSlug);
  if (!found) return undefined;
  const quizzes = found.lesson.body.filter(
    (b): b is Extract<Block, { type: "quiz" }> => b.type === "quiz",
  );
  const q = quizzes[Number(idxStr)];
  if (!q) return undefined;
  return {
    trackSlug,
    lessonSlug,
    lessonTitle: found.lesson.title,
    trackTitle: found.track.title,
    quiz: q,
  };
}

/** The three tiers, in order, for sorting and rendering. */
export const LEVELS: Level[] = ["Basics", "Intermediate", "Advanced"];

/** A lesson's tier, falling back to "Basics" when not set. */
export function lessonLevel(lesson: Lesson): Level {
  return lesson.level ?? "Basics";
}

/** A module's tier, falling back to "Basics" when not set. */
export function moduleLevel(mod: Module): Level {
  return mod.level ?? "Basics";
}

/** Returns the starter (and an optional hint) for the side practice pane,
 *  using `lesson.practice` if set, otherwise a per-track default. */
export function getLessonPractice(
  lesson: Lesson,
  track: Track,
): {
  html?: string;
  css?: string;
  js?: string;
  hint?: string;
} {
  if (lesson.practice) return lesson.practice;
  // Track-flavored defaults. Every track gets an HTML/CSS/JS scratch space —
  // even Python/SQL/etc. — because having a place to tinker beats nothing.
  // Tracks whose primary language doesn't run in the browser also include a
  // "use this external playground" hint.
  switch (track.slug) {
    case "html-css":
      return {
        html: `<h1>Hello, web</h1>
<p>Edit me — the preview updates as you type.</p>
<button>Try styling me</button>`,
        css: `body { font: 16px/1.5 system-ui, sans-serif; padding: 1.5rem; color: #0f172a; }
h1 { color: #0ea5e9; margin: 0 0 .5rem; }
button { font: inherit; padding: .5rem 1rem; border-radius: .375rem; cursor: pointer; }`,
      };
    case "javascript":
      return {
        html: `<div id="out"></div>`,
        css: `body { font: 14px/1.5 system-ui, sans-serif; padding: 1.5rem; }
#out { white-space: pre-wrap; }`,
        js: `// Scratch space for the lesson. Whatever you log shows up below.
const out = document.querySelector("#out");

function log(...args) {
  out.textContent += args.map(String).join(" ") + "\\n";
}

log("Hello from JS!");
log(2 + 2);`,
      };
    case "typescript":
      return {
        html: `<div id="out"></div>`,
        css: `body { font: 14px/1.5 system-ui, sans-serif; padding: 1.5rem; }
#out { white-space: pre-wrap; }`,
        js: `// The browser runs JavaScript — strip types in your head as you go.
// (For real TS practice, use https://stackblitz.com or the TypeScript Playground.)
const out = document.querySelector("#out");
const log = (...a) => (out.textContent += a.map(String).join(" ") + "\\n");

log("TypeScript types are erased; this runs as JS.");`,
        hint: "Browsers don't run TypeScript directly. For real TS, use the TypeScript Playground or StackBlitz.",
      };
    case "react":
      return {
        html: `<div id="root"></div>`,
        css: `body { font: 14px/1.5 system-ui, sans-serif; padding: 1.5rem; }`,
        js: `// JSX needs a build step — use StackBlitz/CodeSandbox for real React practice.
// This scratch is plain DOM, useful for the underlying ideas.
const root = document.querySelector("#root");
root.innerHTML = "<h2>Click me to learn React</h2>";`,
        hint: "JSX/React needs a build step. For real React, use StackBlitz (https://stackblitz.com/fork/react).",
      };
    case "nodejs":
      return {
        html: `<pre id="out"></pre>`,
        css: `body { font: 13px/1.5 ui-monospace, SF Mono, Menlo, monospace; padding: 1.5rem; }`,
        js: `// Node.js runs server-side — this is a JS scratch space for ideas.
// For real Node practice, use https://stackblitz.com or run \`node\` locally.
document.querySelector("#out").textContent = "Use \`node\` locally or StackBlitz for real Node.js.";`,
        hint: "Node.js runs server-side. Use StackBlitz, Replit, or `node` locally to actually run server code.",
      };
    case "python":
      return {
        html: `<div style="font:14px/1.5 system-ui,sans-serif;padding:1.5rem;max-width:30rem;">
  <p><strong>Python doesn't run in the browser.</strong></p>
  <p style="color:#475569;">For real Python practice, use one of:</p>
  <ul style="color:#475569;line-height:1.8;">
    <li><a href="https://replit.com" target="_blank">Replit</a> — full Python online</li>
    <li><a href="https://stackblitz.com" target="_blank">StackBlitz</a> — Python via WebContainers</li>
    <li><a href="https://docs.python.org/3/tutorial/" target="_blank">python.org</a> — install locally</li>
  </ul>
  <p style="color:#475569;">This scratch is HTML/CSS/JS — handy for visualizing concepts.</p>
</div>`,
        hint: "Python doesn't run in the browser — use Replit, StackBlitz, or a local Python install.",
      };
    case "sql":
      return {
        html: `<div style="font:14px/1.5 system-ui,sans-serif;padding:1.5rem;max-width:30rem;">
  <p><strong>SQL practice:</strong></p>
  <ul style="color:#475569;line-height:1.8;">
    <li><a href="https://sqliteonline.com" target="_blank">SQLite Online</a> — instant in-browser SQLite</li>
    <li><a href="https://www.db-fiddle.com" target="_blank">DB Fiddle</a> — Postgres / MySQL / SQLite</li>
    <li><a href="https://pg-sql.com" target="_blank">pg-sql.com</a> — Postgres playground</li>
  </ul>
  <p style="color:#475569;">This scratch is HTML/CSS/JS — handy for sketching schemas visually.</p>
</div>`,
        hint: "Run SQL at SQLite Online, DB Fiddle, or pg-sql.com.",
      };
    default:
      // Supporting tracks (CLI, DevTools, APIs, Auth, Deployment, Testing) —
      // generic scratch space.
      return {
        html: `<h2>Scratch space</h2>
<p>HTML/CSS/JS playground — handy for trying small ideas alongside the lesson.</p>`,
        css: `body { font: 15px/1.6 system-ui, sans-serif; padding: 1.5rem; color: #0f172a; }
h2 { margin: 0 0 .5rem; }`,
      };
  }
}

export function allLessonRefs(track: Track): { trackSlug: string; lessonSlug: string }[] {
  return track.modules.flatMap((m) =>
    m.lessons.map((l) => ({ trackSlug: track.slug, lessonSlug: l.slug })),
  );
}

// Recommended order across tracks for the full-stack roadmap page.
export const fullStackPath: { trackSlug: string; why: string }[] = [
  { trackSlug: "html-css", why: "Every web page is HTML structure and CSS style. Start here — no tooling required." },
  { trackSlug: "javascript", why: "The language of the browser. Add interactivity, learn programming fundamentals." },
  { trackSlug: "react", why: "Build real UIs from components instead of hand-wiring the DOM." },
  { trackSlug: "typescript", why: "Add a type system to your JS/React so the editor catches bugs for you." },
  { trackSlug: "nodejs", why: "Move to the backend with the language you already know — build APIs with Express." },
  { trackSlug: "sql", why: "Persist your data. Learn the relational model and SQL queries every backend needs." },
  { trackSlug: "python", why: "A second backend language worth knowing — and the gateway to data & ML work." },
];

// The supporting skills (the cards in the roadmap picture) — a sensible order to pick them up.
export const supportingPath: { trackSlug: string; why: string }[] = [
  { trackSlug: "command-line-git", why: "You'll use the terminal and Git from day one — every other skill assumes them." },
  { trackSlug: "browser-devtools", why: "Your debugging superpower: inspect, log, breakpoint, and watch the network instead of guessing." },
  { trackSlug: "apis-http", why: "The moment your frontend needs data, it's HTTP — methods, status codes, JSON, and fetch()." },
  { trackSlug: "auth", why: "Logins are everywhere and easy to get wrong. Learn the concepts, then lean on a provider." },
  { trackSlug: "deployment", why: "An app on localhost isn't a product. Builds, hosts, env vars, domains, HTTPS." },
  { trackSlug: "testing", why: "The safety net that lets you change code without fear: unit → component → a smoke of e2e." },
];
