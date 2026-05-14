# Learn Full‑Stack

An interactive, self‑paced guide to full‑stack web development — built with Next.js (App Router) and Tailwind CSS.

Thirteen tracks — seven languages & frameworks (HTML & CSS, JavaScript, TypeScript, React, Node.js, Python, SQL) and six supporting skills (the Command Line & Git, Browser DevTools, APIs & HTTP, Authentication, Deployment & Hosting, Testing) — each laid out as a full course: a **Basics** intro module, an **Intermediate** module, and an **Advanced** module, with every lesson written out in full (prose, code samples, callouts, interactive blocks — flip cards, click‑through walk‑throughs, predict‑the‑output puzzles, **runnable in‑browser labs** — and an end‑of‑lesson quiz). Every lesson carries a Basics / Intermediate / Advanced level tag, ends with a "Remember this" recap, has a "Coming up" section showing the rest of the module plus the later modules with their lessons, and gives you a personal notes textarea you can scribble in. Each track ends with a hands‑on **project brief** with acceptance criteria — reading earns understanding, building earns the skill.

Quizzes you've answered come back on a spaced‑repetition curve via `/review` (5 min → 1 day → 3 days → 7 days → 30 days). Press **⌘K** anywhere to jump to a lesson, track, glossary term, or page.

Everything — completed lessons, notes, review schedule — is stored locally in your browser; no account, nothing leaves the machine.

## Routes

| Route | What's there |
| --- | --- |
| `/` | Landing page: the recommended path, all tracks, and a resume card for returning visitors |
| `/tracks` | Every track, grouped into language/framework and supporting‑skills |
| `/tracks/[slug]` | Track overview — three modules (Basics/Intermediate/Advanced) with their lessons, a Prereq nudge if you skipped ahead, and the track's hands‑on **project brief** with acceptance criteria |
| `/tracks/[slug]/[lesson]` | A lesson: level tag, prose, code blocks (with copy), interactive blocks (flip cards, click‑through walk‑throughs, predict‑the‑output, **runnable labs**), quizzes, "Remember this" recap, your own notes textarea, "Coming up" section, prev/next that crosses module boundaries, in‑module sidebar |
| `/roadmap` | Full‑stack roadmap in order, supporting‑skills path, capstone idea |
| `/review` | Spaced‑repetition queue of quizzes you've answered — SM‑2‑ish scheduling |
| `/glossary` | Plain definitions for the jargon (DOM, CORS, JWT, REST…) |
| `/progress` | Dashboard: overall %, per‑track bars, jump‑back‑in links, and a reset |
| `⌘K` / `Ctrl+K` | Command palette — search lessons, tracks, projects, glossary terms, and top pages |

## Block types in lesson content

Every lesson is a list of `Block`s in [`src/lib/curriculum.ts`](src/lib/curriculum.ts). Available types:

| Type | What it renders |
| --- | --- |
| `p`, `h`, `list`, `ol`, `code`, `callout` | Prose, headings, lists, code blocks, tip/info/warn callouts |
| `quiz` | Multiple‑choice check at the end of a section; outcomes feed `/review` |
| `flip` | Tap‑to‑reveal flashcards |
| `steps` | Click‑through walkthroughs (one step at a time) |
| `try` | Predict‑the‑output / spot‑the‑bug with a reveal button |
| `lab` | **Runnable in‑browser sandbox** — editable HTML/CSS/JS, sandboxed `<iframe>` preview |

## Project layout

```
src/
  app/                       App Router pages (all statically generated)
    tracks/[slug]/[lesson]/  Dynamic track + lesson routes
    progress/                Progress dashboard
    review/                  Spaced-repetition queue
    glossary/                Glossary of terms
    not-found.tsx            Custom 404
  components/
    progress.tsx             Completed lessons + last-visit store
    learning-state.tsx       Review schedule (SM-2) + notes store
    progress-ui.tsx          Progress bars, lesson checkboxes, resume card, visit tracker
    progress-dashboard.tsx   The /progress dashboard UI
    lesson-body.tsx          Renders a lesson's content blocks
    lesson-recap.tsx         End-of-lesson "Remember this" card
    lesson-notes.tsx         Personal notes textarea per lesson
    code-block.tsx           Code block with copy-to-clipboard
    inline-code.tsx          Renders `code spans` inside prose
    interactive.tsx          Interactive blocks: FlipCards, Steps, TryIt
    lab.tsx                  Runnable in-browser HTML/CSS/JS sandbox
    level-tag.tsx            Basics / Intermediate / Advanced pill (+ LevelDot)
    quiz.tsx                 End-of-lesson quiz (records SM-2 outcomes)
    review-client.tsx        /review page's interactive client
    prereq-banner.tsx        Soft nudge when prereq tracks are incomplete
    command-palette.tsx      ⌘K search across the whole site
    site-header.tsx / site-footer.tsx / track-card.tsx
  lib/
    curriculum.ts            All track/module/lesson/project content + helpers + glossary
```

Adding a lesson, project, or glossary term is a data edit in `src/lib/curriculum.ts` — every page, static param, sidebar, search index, and progress calculation derives from it.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (also runs typecheck)
npm run lint
```
