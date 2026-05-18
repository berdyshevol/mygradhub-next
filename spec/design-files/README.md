# MyGradHub — Design

High-fidelity, mobile-first design covering all 13 pages from the V1 spec.
Each page lives in its own three files: a JSX component, an HTML wrapper, and a PNG screenshot.

**Start here:** open [`pages/index.html`](pages/index.html) for the index of all pages.

---

## The 13 pages

| # | Page | Route | Auth | Files |
|---|---|---|---|---|
| **Public — no account needed** ||||
| 01 | Homepage | `/` | — | `pages/01-homepage.{html,jsx,png}` |
| 02 | Sign Up | `/signup` | — | `pages/02-signup.{html,jsx,png}` |
| 03 | Log In | `/login` | — | `pages/03-login.{html,jsx,png}` |
| 04 | Forgot Password | `/forgot-password` | — | `pages/04-forgot-password.{html,jsx,png}` |
| 05 | Vendor Directory | `/vendors` | — | `pages/05-vendor-directory.{html,jsx,png}` |
| 06 | Vendor Profile | `/vendors/[id]` | — | `pages/06-vendor-profile.{html,jsx,png}` |
| 07 | Grad Page (shareable) | `/grad/[slug]` | — | `pages/07-grad-page.{html,jsx,png}` |
| **Authenticated — family logged in** ||||
| 08 | Dashboard | `/dashboard` | ✓ | `pages/08-dashboard.{html,jsx,png}` |
| 09 | Edit Profile | `/dashboard/edit` | ✓ | `pages/09-edit-profile.{html,jsx,png}` |
| 10 | Photo Upload | `/dashboard/photos` | ✓ | `pages/10-photo-upload.{html,jsx,png}` |
| 11 | My Bookmarks | `/bookmarks` | ✓ | `pages/11-bookmarks.{html,jsx,png}` |
| **Admin — James only** ||||
| 12 | Admin · Vendors | `/admin/vendors` | admin | `pages/12-admin-vendors.{html,jsx,png}` |
| 13 | Admin · Inquiries | `/admin/inquiries` | admin | `pages/13-admin-inquiries.{html,jsx,png}` |

---

## How files are organized

```
.
├── pages/
│   ├── index.html                       ← grid of links to all 13 pages
│   ├── 01-homepage.html                 ← what you open in a browser
│   ├── 01-homepage.jsx                  ← the React component source
│   ├── 01-homepage.png                  ← static screenshot
│   ├── 02-signup.{html,jsx,png}
│   └── …                                  one set of 3 per page, 13 pages
│
├── styles.css                           ← all design tokens + component classes
├── components.jsx                       ← shared icons, TopBar, TabBar, Wordmark, Photo, Confetti
├── ios-frame.jsx                        ← iPhone device frame scaffold
├── browser-window.jsx                   ← desktop browser chrome (reserved for future desktop pages)
│
└── README.md
```

### Per-page files

For any page **NN-name**:

- **`pages/NN-name.html`** — the deliverable. Open it in a browser, share the file, screenshot it. Loads React + Babel + the page's JSX + shared scripts, then renders the page inside an iPhone frame.
- **`pages/NN-name.jsx`** — the React component. Contains exactly one page-level function plus its sub-components. Exports the component to `window` so the HTML can render it. **This is the source you edit when changing a page.**
- **`pages/NN-name.png`** — a high-resolution PNG screenshot, useful for embedding in docs or sharing without the file.

### Shared files

These four files are referenced by every page's HTML and shouldn't usually be touched without thinking system-wide:

- **`styles.css`** — design tokens (colors, type, radii) and base component classes (`.mg-btn`, `.mg-input`, `.mg-card`, `.mg-chip`, `.mg-ribbon`, `.mg-photo`, `.mg-tabbar`).
- **`components.jsx`** — shared React components: the icon set (`Icon.cap`, `Icon.bookmark`, etc.), `Wordmark`, `TopBar`, `TabBar` (bottom nav), the striped `Photo` placeholder, and the deterministic `Confetti` sprinkle.
- **`ios-frame.jsx`** — the iPhone status bar, dynamic island, and home indicator.
- **`browser-window.jsx`** — macOS Chrome window chrome (reserved for desktop variants).

---

## Design direction

- **Type pairing:** Newsreader (serif, for warmth + ceremony — headlines, names, italic accents) + Geist (sans, for UI and body) + Geist Mono (tiny eyebrow labels, URLs).
- **Palette:** warm cream paper `#F7F1E8`, deep ink `#1F1611`, single celebratory accent terracotta `#B8462A`, sage `#6F7A52` for category tags, gold `#C99A4A` for stars.
- **Motif:** a 2px terracotta ribbon (`.mg-ribbon`) as recurring section divider — subtle, ties screens together without being literal cap-and-gown iconography.
- **Imagery:** striped placeholders with monospace captions ("SENIOR PORTRAIT", "BABY", "PROM") — ready to swap for real family uploads.
- **Voice:** second-person, present tense, warm. "Your celebration", "Tell Amber about your day", "From day one, you've kept us on our toes".
- **Admin pages** intentionally feel different — dark ink top bar with a terracotta ADMIN badge — to make the context shift obvious to James and signal "internal tool" vs. the warm family-facing design.

---

## Editing tips

- **Change visuals globally** (color, font, spacing): edit `styles.css`. Tokens at the top cascade through every page.
- **Change one page:** edit `pages/NN-name.jsx`. Reload the matching `.html` to see changes. Re-take the screenshot if you want the PNG updated too.
- **Change a shared element** (icon, photo placeholder, tab bar): edit `components.jsx`. All 13 pages pick up the change automatically.
- **Add a new page:** create `pages/14-something.{html,jsx}` — copy any existing pair as a template; only the page component changes. Add a row to `pages/index.html`. Optionally screenshot it.

---

## Status vs. PRD

All 13 pages from the PRD/spec are designed. Suggested next rounds:

- Desktop / tablet layouts for the public pages (Homepage, Vendor Directory, Grad Page) — currently mobile-only.
- Empty / first-time states for Dashboard and Bookmarks.
- Photo lightbox / full-screen viewer (currently photos are static placeholders).
- Email templates (welcome, inquiry-received, password reset).
- Loading / error states for slow networks.
- Onboarding tour for first sign-in.
