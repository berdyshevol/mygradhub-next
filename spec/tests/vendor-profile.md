# Vendor Profile — Behavior Tests

_Feature: Individual vendor page with portfolio and inquiry form (`/vendors/[id]`)_

> **Note:** Vendor URLs use an opaque database ID rather than a human-readable slug. Vendor pages are discovered through the directory, not shared directly by users, so a memorable URL is not required.

---

## SCENARIO 1 — View a vendor profile page

**Given** a vendor exists in the directory  
**When** I tap on a vendor card in the directory  
**Then** I am taken to that vendor's profile page  
**And** I see: name, category, city, specialty tags, bio, portfolio photos, contact info, inquiry form  

### Acceptance criteria
- [ ] Page is accessible without login
- [ ] All sections render on mobile without horizontal overflow
- [ ] Contact info section shows email, phone, and address (only fields set by admin)
- [ ] Portfolio section shows photos in a masonry/grid layout
- [ ] If a section has no data (e.g. no phone), that row is hidden — not shown as blank

---

## SCENARIO 2 — Submit an inquiry (not logged in)

**Given** I am not logged in  
**And** I am on a vendor profile page  
**When** I fill in my name, email, and a message in the inquiry form  
**And** I tap "Send inquiry"  
**Then** I see a success confirmation: "Inquiry sent — [Vendor name] usually replies within a day"  
**And** the inquiry is stored in the admin panel  
**And** an email notification is sent to the admin  

### Acceptance criteria
- [ ] Name, Email, Message are all required — form cannot be submitted if any are empty
- [ ] Email must be a valid format
- [ ] No login required to submit
- [ ] Submission is saved to the database and visible in the admin inquiries panel
- [ ] Email notification is sent immediately on submission
- [ ] No confirmation email is sent to the inquiry submitter in V1 — the on-screen success message is the only confirmation
- [ ] Success state replaces the submit button (no page reload)

---

## SCENARIO 3 — Submit an inquiry with missing fields

**Given** I am on a vendor profile page  
**When** I tap "Send inquiry" without filling in all fields  
**Then** I see inline validation errors on the empty required fields  
**And** the form is not submitted  

### Acceptance criteria
- [ ] Each missing required field shows its own error (e.g. "Name is required")
- [ ] Errors appear on submit attempt (not as user types)
- [ ] Focus moves to the first invalid field

---

## SCENARIO 4 — Submit an inquiry with an invalid email

**Given** I am on a vendor profile page  
**When** I type "not-an-email" in the email field  
**And** I tap "Send inquiry"  
**Then** I see an error: "Please enter a valid email address"  
**And** the form is not submitted  

### Acceptance criteria
- [ ] Email format is validated client-side before submission
- [ ] Server also validates and returns an error if bypassed

---

## SCENARIO 5 — Prevent accidental double-submission

**Given** I have already submitted an inquiry to a vendor in this session  
**When** I try to submit the same form again  
**Then** the "Send inquiry" button is disabled or the success state is still shown  

### Acceptance criteria
- [ ] Button is disabled after successful submission (component state only — resets on page navigation or refresh)
- [ ] Refreshing the page resets the form (user can submit again if they choose)

---

## SCENARIO 6 — Bookmark a vendor from the profile page

**Given** I am logged in  
**And** I am on a vendor profile page  
**When** I tap the bookmark icon in the top-right  
**Then** the icon fills (solid terracotta)  
**And** the vendor appears in my Bookmarks  
**When** I tap the filled bookmark icon  
**Then** the vendor is removed from my Bookmarks  

### Acceptance criteria
- [ ] Bookmark state is accurate — if already bookmarked before arriving, icon starts filled
- [ ] State updates instantly (optimistic UI)
- [ ] Bookmark persists across sessions

---

## SCENARIO 7 — Bookmark attempt while logged out (vendor profile)

**Given** I am NOT logged in  
**And** I am on a vendor profile page  
**When** I tap the bookmark icon  
**Then** I see a prompt: "Log in to save vendors"  
**And** tapping it takes me to the Log In page  

### Acceptance criteria
- [ ] Same behavior as bookmark in directory (consistent)
- [ ] After logging in, user is returned to the same vendor profile page

---

## SCENARIO 8 — Portfolio photos display correctly

**Given** a vendor has 8 portfolio photos  
**When** I view the vendor profile  
**Then** I see a photo grid with the first 6 photos visible  
**And** a "See all" link shows the remaining 2  

### Acceptance criteria
- [ ] Grid shows max 6 photos initially (first photo spans 2 columns × 2 rows as hero)
- [ ] "See all" opens a full-screen lightbox gallery
- [ ] If vendor has 6 or fewer photos, all photos are shown and no "See all" link is shown
- [ ] Photos are lazy-loaded for performance
