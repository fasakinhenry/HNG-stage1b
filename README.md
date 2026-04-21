# 🎯 Profile.Card — Stage 1B

A fully **accessible**, **responsive**, and **testable** Profile Card built with **plain HTML, CSS, and vanilla JavaScript** — no frameworks, no build tools.

This project follows the **Frontend Wizards Stage 1B requirements**, ensuring semantic structure, accessibility, and automated test compatibility via `data-testid`.

## 🚀 Live Demo

> [https://hng-stage1b-henqsoft.vercel.app](https://hng-stage1b-henqsoft.vercel.app)

## ✅ Core Features

* Semantic HTML structure (`article`, `figure`, `nav`, `section`)
* Fully accessible (WCAG AA compliant)
* Responsive layout (mobile → desktop)
* Live updating epoch time (milliseconds)
* Keyboard navigable
* Test-friendly via strict `data-testid` usage
* Zero dependencies

## 🧪 Required `data-testid` Map

| `data-testid`               | Element     | Description          |
| --------------------------- | ----------- | -------------------- |
| `test-profile-card`         | `<article>` | Root container       |
| `test-user-name`            | `<h2>`      | User name            |
| `test-user-bio`             | `<p>`       | Short bio            |
| `test-user-time`            | `<output>`  | Epoch time (ms)      |
| `test-user-avatar`          | `<img>`     | Profile image        |
| `test-user-social-links`    | `<nav>`     | Social links wrapper |
| `test-user-social-twitter`  | `<a>`       | Twitter link         |
| `test-user-social-github`   | `<a>`       | GitHub link          |
| `test-user-social-linkedin` | `<a>`       | LinkedIn link        |
| `test-user-social-youtube`  | `<a>`       | YouTube link         |
| `test-user-hobbies`         | `<ul>`      | Hobbies list         |
| `test-user-dislikes`        | `<ul>`      | Dislikes list        |

⚠️ All `data-testid` values are exact and required for automated testing.

## 🧱 Semantic Structure

```
<article data-testid="test-profile-card">
  <div class="card-hero">
    <figure>
      <img data-testid="test-user-avatar" />
      <figcaption />
    </figure>

    <div>
      <header>
        <h2 data-testid="test-user-name"></h2>
      </header>
      <p data-testid="test-user-bio"></p>
    </div>
  </div>

  <div role="status">
    <output data-testid="test-user-time" aria-live="polite"></output>
  </div>

  <div class="card-body">
    <section>
      <nav data-testid="test-user-social-links">
        <ul>
          <li><a data-testid="test-user-social-*"></a></li>
        </ul>
      </nav>
    </section>

    <section>
      <ul data-testid="test-user-hobbies"></ul>
    </section>

    <section>
      <ul data-testid="test-user-dislikes"></ul>
    </section>
  </div>
</article>
```

## ♿ Accessibility

* Descriptive `alt` text for avatar (no placeholders like "image")
* `aria-live="polite"` and `aria-atomic="true"` for time updates
* `role="status"` for announcing time changes
* Social links include accessible labels and “opens in new tab” context
* Keyboard navigation fully supported (tab + focus states)
* Visible `:focus-visible` styles
* Color contrast meets WCAG AA standards

## 📐 Responsiveness

| Breakpoint | Behavior                                    |
| ---------- | ------------------------------------------- |
| ≤ 500px    | Stacked layout (avatar above text)          |
| ≥ 501px    | Two-column layout (avatar left, text right) |
| ≤ 520px    | Hobbies and dislikes stacked                |
| ≥ 521px    | Hobbies and dislikes side-by-side           |

* Built with CSS Grid and Flexbox
* Handles dynamic content without layout breaking
* Uses `flex-wrap` to prevent overflow

## ⚙️ Behavior

* Displays current epoch time using `Date.now()`
* Updates every 1 second
* Social links open in new tab with `rel="noopener noreferrer"`
* Avatar uses a deterministic URL (e.g., DiceBear) and is easily replaceable

## ⚖️ Design Decisions

| Decision            | Reason                                     |
| ------------------- | ------------------------------------------ |
| `<output>` for time | Semantically correct for computed values   |
| 1s interval         | Balances performance and real-time updates |
| Inline SVG icons    | No dependency on icon libraries            |
| Semantic HTML       | Improves accessibility and maintainability |
| Neo-brutalist UI    | Consistent visual style                    |

## ✅ Acceptance Checklist

* [x] All required elements exist with correct `data-testid`
* [x] Semantic HTML is used appropriately
* [x] Time reflects `Date.now()` accurately
* [x] Avatar includes valid `alt` text
* [x] Social links are accessible and functional
* [x] Hobbies and dislikes are separate lists
* [x] Keyboard navigation works correctly
* [x] Layout is responsive across screen sizes

## 📦 Deployment

```bash
# Netlify
Drag and drop profile.html

# GitHub Pages
Enable Pages from repository settings

# Vercel
vercel --prod
```

## 📌 Submission

* Live URL: [https://hng-stage1b-henqsoft.vercel.app](https://hng-stage1b-henqsoft.vercel.app)
* GitHub Repository: [https://github.com/fasakinhenry/profile-card](https://github.com/fasakinhenry/HNG-stage1b)
* Deadline: April 17, 2026 — 11:59 PM

> Made with ❤️ by [Fasakin Henry](https://github.com/fasakinhenry)