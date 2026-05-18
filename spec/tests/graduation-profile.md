# Graduation Profile — Behavior Tests

_Feature: Creating and managing the graduate's profile_

---

## SCENARIO 1 — Create a graduation profile (first time)

**Given** I just signed up and have no profile yet  
**And** I am on the Dashboard  
**When** I see the prompt "Create your graduation page"  
**And** I tap it  
**Then** I am taken to a profile creation form  
**When** I fill in graduate's name, school, graduation year, and city  
**And** I tap "Save"  
**Then** my graduation profile is created  
**And** I am returned to the Dashboard with my profile visible  

### Acceptance criteria
- [ ] Required fields: Graduate's name, School, Graduation year, City
- [ ] Optional fields: Personal note, What's next (e.g., "Attending Oregon State, Fall 2026") — both displayed on the public graduation page
- [ ] Graduation year must be a valid 4-digit year (2000–2040)
- [ ] A unique slug is auto-generated from the graduate's name (e.g. "Sophia Chen" → `sophia-chen`)
- [ ] User is sent to `/dashboard` after save with the profile hero card visible

---

## SCENARIO 2 — Edit an existing profile

**Given** I have a graduation profile  
**And** I am on the Dashboard  
**When** I tap "Edit"  
**Then** I am taken to the Edit Profile page with all current values pre-filled  
**When** I change the graduate's school name  
**And** I tap "Save"  
**Then** the change is saved  
**And** I am returned to the Dashboard  
**And** the updated school name is visible on the Dashboard hero card  

### Acceptance criteria
- [ ] All fields load with existing values on page open
- [ ] Save button is disabled if no changes have been made (optional but preferred)
- [ ] Changes reflect immediately on Dashboard after save
- [ ] Changes also reflect on the public shareable page

---

## SCENARIO 3 — Edit the page URL slug

**Given** I am on the Edit Profile page  
**When** I change the URL slug field (e.g. from `sophia-chen` to `sophia-c-2026`)  
**And** I tap "Save"  
**Then** my shareable page is now accessible at the new URL  
**And** the old URL no longer works  

### Acceptance criteria
- [ ] Slug may only contain lowercase letters, numbers, and hyphens
- [ ] Slug must be unique — if taken, an inline error is shown: "This URL is already taken"
- [ ] Availability is checked before saving (ideally with inline validation as user types)
- [ ] Old slug returns a 404 — no automatic redirect in V1
- [ ] A warning is shown in the UI before saving: "Changing your URL will break any links you've previously shared"

---

## SCENARIO 4 — Edit page visibility

**Given** I am on the Edit Profile page  
**When** I change visibility from "Anyone with the link" to "Private — passcode required"  
**And** I tap "Save"  
**Then** the public grad page asks visitors for a passcode  
**When** I switch back to "Anyone with the link"  
**Then** the page is publicly accessible again without a passcode  

### Acceptance criteria
- [ ] Default visibility is "Anyone with the link"
- [ ] When set to private, the public page shows a passcode entry screen
- [ ] Passcode is set by the user (a simple field on Edit Profile when private is selected)
- [ ] Passcode must be at least 4 characters
- [ ] Passcode is stored as a bcrypt hash — it cannot be retrieved or displayed after saving
- [ ] When editing a profile with an existing passcode, the passcode field is blank; leaving it blank keeps the existing passcode; entering a new value replaces it
- [ ] No passcode recovery in V1 — if forgotten, the owner must set a new passcode or switch visibility back to "Anyone with the link"
- [ ] Owner always sees their own page without a passcode

---

## SCENARIO 5 — One profile per account

**Given** I already have a graduation profile  
**When** I navigate to the profile creation form directly  
**Then** I am redirected to the Edit Profile page for my existing profile  
**And** no second profile can be created  

### Acceptance criteria
- [ ] Backend enforces one profile per user account
- [ ] No UI path allows creating a second profile

---

## SCENARIO 6 — Delete the profile

**Given** I am on the Edit Profile page  
**When** I tap "Delete this page"  
**Then** I see a confirmation dialog: "Are you sure? This will permanently delete your page and all photos."  
**When** I confirm  
**Then** the profile and all uploaded photos are deleted  
**And** I am returned to the Dashboard with the "Create your graduation page" prompt  
**And** the public URL returns a 404  

### Acceptance criteria
- [ ] Deletion requires explicit confirmation — no accidental delete
- [ ] All photos associated with the profile are deleted from storage
- [ ] Public URL returns 404 immediately after deletion
- [ ] Action is irreversible — no undo in V1
