# MyGradHub — Product Requirements Document (V1)

_Owner: James Mayo / Mayo Equity Group_
_Last updated: May 14, 2026_

---

## 1. Product Vision

MyGradHub is a warm, personal platform built around graduation celebrations. It helps families and students organize graduation-related information in one place — creating shareable graduation pages, preserving memories, and discovering local vendors for their celebration.

The product must feel emotionally different from a generic marketplace or social media platform. It should feel celebratory, simple, and trustworthy — especially on mobile.

---

## 2. Target Users

**Primary users (V1)**

- Parents and families of graduating students
- Students (high school, college)

**Secondary users (V1)**

- Platform admin (James) — manages vendors and tracks inquiries

**Future users (V2+)**

- Vendors (self-serve onboarding)
- Photographers

---

## 3. Design Principles

1. **Simple over complete** — every screen should do one thing well. No feature overload.
2. **Mobile-first** — the majority of users will arrive on a phone. The experience must be excellent on mobile from day one.
3. **Warm and celebratory** — the visual tone should feel personal and positive, not corporate or transactional.
4. **Accessible** — clarity and simplicity are non-negotiable. The product serves users of all abilities.
5. **Launch fast** — a focused, polished V1 is more valuable than a feature-heavy late launch.

---

## 4. V1 Scope

### 4.1 In Scope

- Mobile-first web application
- Parent/family authentication
- Graduation profiles
- Shareable public graduation pages
- Photo uploads and gallery
- Vendor directory with search
- Vendor profile pages
- Bookmark / save vendors
- Contact/inquiry form on vendor profiles
- Email notification on new inquiry
- Admin panel — vendor management and inquiry tracking
- Preview deployments on every update (Vercel)
- Production deployment under James's ownership

### 4.2 Out of Scope (V2+)

- Stripe payments / booking flow
- Vendor self-serve onboarding
- Reviews and ratings
- Advanced search filters
- Messaging / chat
- Analytics and reporting
- Native mobile app
- Photographer role / family role separation
- Venue and hotel partnerships
- Social features (comments, tagging, sharing feeds)

---

## 5. Features

### 5.0 Homepage

The public landing page — the first screen most users see when they discover MyGradHub.

**Sections:**
- Hero: headline, subheadline, primary CTA ("Create your page") and secondary CTA ("Browse vendors")
- How it works: three-step overview (Make a page → Drop in photos → Share the link)
- Vendor preview strip: horizontal scroll of sample vendor cards
- Testimonial block: a single family quote
- Bottom CTA: repeat of the primary sign-up action

**Requirements:**
- Accessible without login
- Mobile-first layout
- All CTAs link to Sign Up or the Vendor Directory

---

### 5.1 Authentication

Users (parents/families) can create an account and log in. No public registration for vendors in V1 — vendors are added by the admin only.

**Requirements:**
- Sign up and log in via email or Google
- Log out is accessible via the settings icon on the Dashboard; ends the session and clears authenticated state
- Forgot password: user receives a reset link by email; link expires after 1 hour and can only be used once; setting a new password signs the user out of all other active sessions
- Authenticated users access their own graduation profile and bookmarks
- Unauthenticated visitors can view public graduation pages and the vendor directory

---

### 5.2 Graduation Profile

Each authenticated user creates a graduation profile representing their graduate.

**Fields:**
- Graduate's name
- School / institution
- Graduation year
- City
- Personal note (optional — displayed on the public graduation page)
- What's next (optional — e.g., "Attending Oregon State, Fall 2026")

**Requirements:**
- One profile per account (V1)
- User can edit their profile at any time
- Each profile has a unique URL slug auto-generated from the graduate's name (e.g. "Sophia Chen" → `sophia-chen`); the slug can be edited by the user
- User can delete their profile and all associated photos; deletion requires explicit confirmation and is permanent
- Profile is the foundation of the shareable graduation page

---

### 5.3 Shareable Public Graduation Page

Each graduation profile generates a unique public URL that anyone can open without logging in.

**Page content:**
- Graduate name, school, graduation year, city
- Personal note (if set)
- What's next (if set)
- Photo gallery (uploaded by the family)
- Warm, celebratory visual presentation

**Requirements:**
- Unique shareable link per profile
- Default visibility: "Anyone with the link" — no login required to view
- Optional private mode: owner can set a passcode; visitors must enter it to view the page
- Share button copies the URL to clipboard (or triggers native share sheet on mobile)
- Unknown or deleted slugs return a styled 404 page with a link back to the homepage
- Owner always sees their own public page without entering a passcode
- Clean, mobile-friendly layout — designed to be shared with extended family and friends
- Page feels personal and celebratory, not like a generic profile card

---

### 5.4 Photo Upload and Gallery

Families upload photos to their graduation profile — creating a memory gallery displayed on the shareable page.

**Requirements:**
- Upload one or multiple photos
- Accepted formats: JPG, PNG, WEBP, HEIC — maximum 10 MB per file
- Maximum 50 photos per graduation profile
- Photos display in a clean gallery layout on the public graduation page
- Basic image management: upload and delete
- No comments, tagging, or social interactions in V1

---

### 5.5 Vendor Directory

A browsable directory of local vendors relevant to graduation celebrations (photographers, florists, venues, caterers, etc.).

**Requirements:**
- Search by vendor name or keyword
- Filter by **category**: All, Photographer, Florist, Catering, Venue, Cake, Music
- Filter by **city**
- Clean card-based listing — vendor name, category, city, specialty tags, thumbnail
- Mobile-friendly browsing experience
- Vendors are seeded manually by the admin; no self-serve onboarding in V1

---

### 5.6 Vendor Profile Page

Each vendor has a dedicated profile page with their details and portfolio.

**Content:**
- Vendor name and category
- City / location
- Specialty tags
- Years in business (optional)
- Bio (short description of the vendor)
- Contact information
- Portfolio photos
- Inquiry / contact form

**Requirements:**
- Accessible without login
- Share button copies the vendor profile URL to clipboard
- Portfolio photos uploaded and managed by the admin on the vendor's behalf
- Portfolio grid shows the first 6 photos by default; a "See all" link opens a full-screen lightbox gallery if more exist
- First photo in the portfolio serves as the cover image on the vendor directory card

---

### 5.7 Bookmark / Save Vendors

Authenticated users can save vendors they are interested in for easy reference later.

**Requirements:**
- Save / unsave any vendor with a single tap
- Saved vendors accessible from the user's account
- Bookmarks persist between sessions
- Saved vendors can be filtered by category on the bookmarks page
- Users can add a private note to any saved vendor (visible only to them, max 280 characters)

---

### 5.8 Inquiry / Contact Form

Each vendor profile includes a simple contact form for families to reach out.

**Fields:**
- Name
- Email
- Message

**Requirements:**
- Available on every vendor profile page
- No login required to submit an inquiry
- Inquiry is stored and visible in the admin panel
- Admin receives an email notification when a new inquiry is submitted
- No payment or booking in V1

---

### 5.9 Admin Panel

A private admin interface for James to manage the platform before and after launch.

**Vendor management:**
- Add new vendors (name, category, city, years in business, bio, contact info, portfolio photos)
- Edit existing vendors
- Toggle a vendor visible or hidden — hidden vendors do not appear in the public directory but are not deleted
- Remove vendors

**Inquiry tracking:**
- View all submitted inquiries
- See which vendor each inquiry was sent to
- New (unread) inquiries are visually distinguished from read ones
- Inquiries are not lost — stored persistently

**Requirements:**
- Accessible only to the admin (James)
- Simple, functional interface — not a consumer-facing design
- Mobile-usable (James may manage from his phone)

---

## 6. User Flows

### New family user
1. Lands on homepage → signs up
2. Creates graduation profile (name, school, year, city)
3. Uploads photos
4. Gets a shareable link → sends to family and friends
5. Browses vendor directory → filters by category and city
6. Views vendor profiles → bookmarks favorites
7. Sends inquiry to a vendor via contact form

### Public visitor (no account)
1. Receives a shared graduation page link → views the page without logging in
2. Can also browse the vendor directory without logging in

### Admin (James)
1. Logs in to admin panel
2. Adds/edits vendors with photos and contact info
3. Reviews incoming inquiries and follows up

---

## 7. Non-Functional Requirements

**Performance**
- Pages load fast on mobile, including photo-heavy pages
- No perceptible lag on filtering in the vendor directory

**Responsiveness**
- Full mobile-first experience across all screens
- Tested on common screen sizes (phone, tablet, desktop)

**Reliability**
- Preview deployment available continuously throughout development
- Production deployment stable at launch

**Accessibility**
- Clear typography, sufficient contrast, legible on small screens
- Simple navigation — no complex interaction patterns

**Ownership**
- GitHub, Vercel, Supabase, and domain under James's ownership from day one
- All code, UI assets, and database structure become property of MyGradHub / Mayo Equity Group upon payment completion

---

## 8. Milestones

| Milestone | Deliverables | Budget | Timeline |
|-----------|-------------|--------|----------|
| M1 | Auth, graduation profile, shareable page, photo gallery | $1,000 | Weeks 1–2 |
| M2 | Vendor directory, vendor profiles, bookmarks | $1,000 | Weeks 3–4 |
| M3 | Inquiry form, email notifications, admin panel, production deploy | $1,000 | Weeks 5–6 |

**Total: $3,000 / 6 weeks**

---

## 9. Process

- Weekly Wednesday check-in calls
- Preview deployment links shared continuously as updates are ready — not only at milestone end
- James reviews and gives feedback during milestones, not only at completion
