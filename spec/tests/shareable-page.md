# Shareable Graduation Page — Behavior Tests

_Feature: Public graduation page (`/grad/[slug]`) viewable without login_

---

## SCENARIO 1 — View a public graduation page without an account

**Given** a graduation profile exists with slug `sophia-chen`  
**And** its visibility is set to "Anyone with the link"  
**When** I open `mygradhub.com/grad/sophia-chen` without being logged in  
**Then** I see the full public graduation page  
**And** I am NOT asked to log in  

### Acceptance criteria
- [ ] Page is fully rendered without authentication
- [ ] No sign-up prompt blocks or overlays the content
- [ ] Page shows: graduate name, class year, school, city, personal note (if set), What's next (if set), photo gallery
- [ ] "Made with MyGradHub · Make your own" footer is visible

---

## SCENARIO 2 — Public page content matches profile data

**Given** a profile with name "Sophia Chen", school "Lincoln High", year 2026, city "Portland, OR", note "We're so proud of you"  
**When** I view the public page  
**Then** I see all those fields displayed correctly  

### Acceptance criteria
- [ ] Graduate name displayed in the hero heading
- [ ] Class year shown as eyebrow label (e.g. "Class of 2026")
- [ ] School, year, city, and optional "What's next" field shown in the facts grid
- [ ] Personal note displayed in italic serif style if provided
- [ ] If no note was entered, the note section is hidden (not shown as empty)

---

## SCENARIO 3 — Photo gallery on the public page

**Given** a profile with 6 uploaded photos  
**When** I view the public page  
**Then** I see a photo gallery with all 6 photos  

### Acceptance criteria
- [ ] Photos display in a grid layout (2-column on mobile)
- [ ] Gallery section shows count (e.g. "6 photos")
- [ ] If no photos have been uploaded, the gallery section is hidden
- [ ] Photos are optimized for mobile — no full-size images causing slow loads

---

## SCENARIO 4 — Share button copies the link

**Given** I am viewing a public graduation page  
**When** I tap the share icon  
**Then** the shareable URL is copied to my clipboard (or the native share sheet opens on mobile)  

### Acceptance criteria
- [ ] On mobile: triggers the native Web Share API if available
- [ ] On desktop (or fallback): copies URL to clipboard with a brief "Copied!" confirmation
- [ ] The URL shown is the clean slug URL (e.g. `mygradhub.com/grad/sophia-chen`)

---

## SCENARIO 5 — Page not found for unknown slug

**Given** no profile exists with slug `unknown-grad`  
**When** I open `mygradhub.com/grad/unknown-grad`  
**Then** I see a 404 page  
**And** a link to the Homepage is shown  

### Acceptance criteria
- [ ] 404 page is styled (not a raw browser error)
- [ ] 404 page includes a link back to the homepage or "Make your own page" CTA

---

## SCENARIO 6 — Private page asks for passcode

**Given** a profile exists with visibility set to "Private — passcode required"  
**And** the owner has set a passcode "sunshine"  
**When** I open the public URL without being the owner  
**Then** I see a passcode entry screen  
**When** I enter the wrong passcode and tap "Enter"  
**Then** I see an error: "Incorrect passcode"  
**When** I enter the correct passcode "sunshine"  
**Then** the full page is shown  

### Acceptance criteria
- [ ] Passcode screen shows the graduate's name so visitor knows they're in the right place
- [ ] Wrong passcode shows error without revealing the correct passcode
- [ ] Correct passcode is remembered for the session (visitor doesn't re-enter on refresh)
- [ ] Owner (logged in) always sees their own private page without entering a passcode

---

## SCENARIO 7 — Owner views their own public page

**Given** I am logged in as the owner  
**When** I copy my shareable link from the Dashboard and open it  
**Then** I see the public page exactly as visitors see it  

### Acceptance criteria
- [ ] No edit controls are shown on the public page (edit only happens from Dashboard)
- [ ] Page renders identically for logged-in owner and anonymous visitor
