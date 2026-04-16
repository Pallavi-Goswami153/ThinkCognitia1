# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.













Gathering project details from the codebase for an accurate report.
Here is a structured project report you can paste into a document and adjust (title page, your name, dates) as needed. It reflects the current codebase in your workspace.
1. Project overview

Field
Detail
Project name

ThinkCognitia (package: thinkcognitia1)

Version

0.0.0 (private)

Purpose

Web app framed as an IQ readout / calculator: user enters a name, chooses topic and difficulty, answers 10 multiple-choice items from an external trivia API, then sees an IQ-style number, how many were correct, interpretive text, and improvement tips.

Important disclaimer (for report)

The “IQ” value is derived in-app from the number of correct answers (see §7). It is not a clinical or standardized IQ test. Open Trivia content is general knowledge, not a normed psychometric battery.
2. Technology stack

Layer
Technology
Language

JavaScript (ES modules, "type": "module")

UI library

React 19 (react, react-dom)

Build tool

Vite 8 (vite, @vitejs/plugin-react)

Routing

react-router-dom v5 (BrowserRouter, Switch, Route, Link, useHistory)

HTTP

Axios

UI components / design

MUI v6 (@mui/material), Emotion (@emotion/react, @emotion/styled), CssBaseline, ThemeProvider, custom theme.js

Linting

ESLint 9 + React Hooks + React Refresh

Fonts

DM Sans, Fraunces (Google Fonts, linked in index.html)
3. Repository / folder structure
ThinkCognitia1/
├── index.html                 # Shell, fonts, title, root mount
├── package.json               # Dependencies & npm scripts
├── vite.config.js             # Vite + React plugin
├── public/                    # Static assets (favicon, manifest, etc.)
│   └── manifest.json          # PWA-style metadata (name, icons, theme)
└── src/
    ├── main.jsx               # React root, ThemeProvider, CssBaseline, index.css
    ├── App.jsx                # Router, global state, fetchQuestions, routes
    ├── App.css                # Layout shell, .app hero background (non-home pages)
    ├── index.css              # CSS variables, typography, #root layout
    ├── theme.js               # MUI theme (palette, typography, button overrides)
    ├── Data/
    │   └── Categories.js      # Category labels + Open Trivia category IDs
    ├── utils/
    │   ├── decodeHtmlEntities.js
    │   ├── normalizeTriviaResults.js
    │   ├── estimateIq.js
    │   └── resultFeedback.js
    ├── assets/                # Bundled images (e.g. home banner JPG, fallback SVG)
    ├── Components/
    │   ├── Header/
    │   ├── Footer/
    │   ├── Question/
    │   └── ErrorMessage/
    └── Pages/
        ├── Home/
        ├── IQAssessment/
        ├── Result/
        └── Quiz/              # Present in repo; not wired in App.jsx routes
4. Application architecture4.1 Entry and providers
main.jsx: mounts <App /> inside StrictMode, wraps with ThemeProvider (appTheme) and CssBaseline, imports index.css.
4.2 Top-level app (App.jsx)
Wraps the UI in BrowserRouter.
Lifted state (single source of truth for the quiz flow):
questions — array of normalized trivia items (after fetch).
name — user’s name (set from Home).
score — count of correct answers (incremented in Question).
fetchQuestions(category, difficulty):
GET Open Trivia Database API (see §6).
Normalizes each result with normalizeTriviaResults (HTML entity decoding).
setQuestions(normalized) and returns the same array.
4.3 Layout shell
layout: column flex, full viewport height behavior.
app: main branded area (background image + gradient in App.css for non-home content).
app__main: flex child for routed pages (flex: 1, min-height: 0).
Footer: below .app (copyright line).
5. Routing and screens

Path
Component
Role
/ (exact)

Home

Collect name, category, difficulty; call fetchQuestions; navigate to /iq-assessment.

/iq-assessment

IQAssessment

Shows welcome line, category + running score, loads Question for current item; loading spinner if questions missing.

/result

Result

Shows IQ headline, stats, feedback sections, CTA back home. Redirects to / if name falsy.
Note: Quiz.jsx exists under Pages/Quiz/ but is not registered in App.jsx’s Switch; only Home, IQAssessment, and Result are active routes.
6. External API

Item
Detail
Service

Open Trivia Database — https://opentdb.com/api.php

Request

amount=10, optional category, optional difficulty, type=multiple

Response usage

Each item includes question, correct_answer, incorrect_answers, category, etc.
6.1 Post-processing
decodeHtmlEntities.js: decodes entities (e.g. &#039;, &amp;) so UI shows proper punctuation; includes a small fix for malformed &#O39;-style sequences before decode.
normalizeTriviaResults.js: maps data.results and decodes question, correct_answer, each incorrect_answers, and category.
7. Business / product logic7.1 Session flow
User submits Home form → fetchQuestions → state questions filled.
User is sent to /iq-assessment.
For each of 10 questions, options are shuffled client-side (sort with random comparator in IQAssessment).
Selecting the option matching correct_answer increments score (Question).
After question index > 8 (i.e. 10th item done), useHistory().push('/result').
Result reads score and computes displayed IQ.
7.2 IQ display formula (estimateIq.js)
Input: correct count clamped to 0–10.
Formula: IQ = 85 + round(correct × 9)
Examples: 0 → 85, 5 → 130, 10 → 175.
7.3 Result copy (resultFeedback.js)
correctSummary: short sentence for 0 / 1–9 / 10 correct.
iqGoodness: paragraphs by displayed IQ bands (<100, <112, <125, <145, else).
improvement: paragraphs by correct count bands (≤3, ≤6, ≤8, else).
7.4 Result UI (Result.jsx)
Two-column grid with two cards: score + IQ + correct picks; insights (two sections).
Bottom row: “Calculate your IQ again” Button as Link to / (SPA navigation).
8. Key components (brief)

Component
Responsibility
Header

Title link to home (ThinkCognitia), divider.

Footer

Copyright / branding line.

Home

MUI form: name, category (Categories.js), difficulty; errors; CTA; side banner image (istockphoto…jpg import with SVG onError fallback).

IQAssessment

Welcome chip, meta (category + score), CircularProgress or Question.

Question

Renders prompt + four options; green/red styling classes; Stop (Link to / + quit handler), Next / Show my IQ; navigation to result after last item.

ErrorMessage

Styled alert strip for validation/API errors.
9. Styling and UX
Global design tokens in index.css (colors, surfaces, shadows, radii, fonts).
App.css: full-page background treatment for the main app shell (image + gradients) on non-home routes as implemented.
Per-page CSS: Home.css, Question.css, IQAssessment.css, Result.css, Header.css, Footer.css, ErrorMessage.css.
MUI theme.js: mode: "light", indigo/violet primary/secondary, rounded buttons, transparent default background so page-level backgrounds show through.
10. Data: categories (Categories.js)
Static list mapping display names to Open Trivia category integer IDs (e.g. General Knowledge 9, Science and Nature 17, …).
One category (Art, value 25) is commented out.
11. NPM scripts

Script
Command
dev / start

vite — development server

build

vite build — production bundle

preview

vite preview — preview production build

lint

eslint .
12. PWA / metadata
public/manifest.json: short_name, name, icons (references favicon.ico, logo192.png, logo512.png — confirm these files exist in public for a clean PWA report).
index.html: viewport meta, favicon, document title (currently along the lines of ThinkCognitia — Start IQ check per file read).
13. Limitations, risks, and report-worthy notes
Not a real IQ test — score is a mapped display value from trivia performance, not WAIS/WISC or similar.
API dependency — Open Trivia rate limits, downtime, or CORS/network issues affect loading (try/catch on Home shows error message).
Shuffle implementation — array.sort(() => Math.random() - 0.5) is not a cryptographically uniform shuffle (acceptable for a game, worth noting in a CS report).
State reset — New run from home updates questions; score may need a reset when starting a new session (verify in code: if score persists across visits without reset, mention as a possible improvement).
Quiz page — unused in router; could be removed or integrated to reduce dead code in report “future work.”
14. Suggested report sections (template)
You can map the above into:
Introduction — problem statement, target user, ThinkCognitia positioning.
Requirements — functional (forms, 10 questions, result) and non-functional (responsive UI, external API).
System design — diagram: User → React → Open Trivia → normalize → UI.
Implementation — stack, folder structure, key modules.
Algorithms — IQ mapping, feedback bands, HTML decode.
UI/UX — MUI, theme, fonts, page layouts.
Testing / limitations — manual test scenarios, API dependency, disclaimer.
Conclusion / future work — persistence, auth, stronger shuffle, score reset, real psychometrics disclaimer, deploy (e.g. static host for Vite build).
