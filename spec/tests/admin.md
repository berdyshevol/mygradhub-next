# Admin Panel — Behavior Tests

_Feature: Admin-only interface for managing vendors and tracking inquiries_

---

## SCENARIO 1 — Access the admin panel

**Given** I am logged in as the admin (James)  
**When** I navigate to `/admin`  
**Then** I see the admin panel with "Vendors" and "Inquiries" sections  

### Acceptance criteria
- [ ] Admin is identified by a designated email address set in an environment variable (`ADMIN_EMAIL`). Any authenticated user whose email matches this value is granted admin access
- [ ] Admin panel is accessible only to the designated admin account
- [ ] Any other logged-in user who navigates to `/admin` sees a 403 or is redirected to the homepage
- [ ] Unauthenticated users are redirected to `/login`

---

## SCENARIO 2 — Add a new vendor

**Given** I am in the admin panel on the Vendors page  
**When** I tap "Add vendor"  
**Then** I see a vendor creation form  
**When** I fill in: name, category, city, specialty tags, email, phone, address, bio  
**And** I upload at least one portfolio photo  
**And** I tap "Save"  
**Then** the vendor is created  
**And** it appears in the vendor directory immediately  

### Acceptance criteria
- [ ] Required fields: Name, Category, City
- [ ] Optional fields: Specialty tags (comma-separated), Email, Phone, Address, Bio, Portfolio photos
- [ ] Category must be one of the defined categories (dropdown, not free text)
- [ ] At least one portfolio photo is strongly recommended but not technically required
- [ ] Vendor appears in the public directory at `/vendors` as soon as saved (no publish step)
- [ ] Admin sees a success confirmation after saving

---

## SCENARIO 3 — Upload portfolio photos for a vendor

**Given** I am on the vendor creation or edit form  
**When** I tap "Add photos"  
**And** I select multiple images  
**Then** the photos upload and are shown as thumbnails in the form  
**And** they appear in the vendor's portfolio on the public vendor profile  

### Acceptance criteria
- [ ] Accepted formats: JPG, PNG, WEBP, HEIC
- [ ] Maximum file size: 10 MB per photo
- [ ] Photos can be reordered (drag) — first photo is the cover image on the vendor card
- [ ] Individual photos can be deleted from the portfolio
- [ ] At least 1 photo required for the vendor card thumbnail to show (otherwise placeholder)

---

## SCENARIO 4 — Edit an existing vendor

**Given** I am on the admin Vendors page  
**And** a vendor "Amber Light Studio" exists  
**When** I tap "Edit" on that vendor  
**Then** the edit form opens with all current values pre-filled  
**When** I update the phone number and add 2 more portfolio photos  
**And** I tap "Save"  
**Then** the changes are saved  
**And** the updated phone number appears on the public vendor profile  
**And** the 2 new photos appear in the portfolio  

### Acceptance criteria
- [ ] All fields are editable
- [ ] Changes are reflected immediately on the public vendor profile page
- [ ] Existing photos are not removed unless explicitly deleted

---

## SCENARIO 5 — Delete a vendor

**Given** I am on the admin Vendors page  
**When** I tap "Delete" on a vendor  
**Then** I see a confirmation: "Remove this vendor from the directory? This cannot be undone."  
**When** I confirm  
**Then** the vendor is removed  
**And** it no longer appears in the vendor directory  
**And** its profile URL returns a 404  

### Acceptance criteria
- [ ] Deletion requires explicit confirmation
- [ ] All portfolio photos are deleted from storage
- [ ] Inquiries submitted to this vendor are retained in the admin panel, attributed to the deleted vendor by name — they are not deleted
- [ ] Bookmarks pointing to this vendor remain in the user's bookmarks list, shown as "Vendor no longer available" — users can manually remove them
- [ ] Action is irreversible in V1

---

## SCENARIO 6 — View all inquiries

**Given** I am in the admin panel on the Inquiries page  
**Then** I see a list of all submitted inquiries  
**And** each row shows: date, sender name, sender email, vendor name, message preview  

### Acceptance criteria
- [ ] Inquiries are sorted by date, newest first
- [ ] Inquiries are never deleted automatically — they persist until manually removed
- [ ] If no inquiries have been submitted yet, an empty state is shown: "No inquiries yet"

---

## SCENARIO 7 — View a single inquiry in detail

**Given** I am on the admin Inquiries page  
**When** I tap on an inquiry row  
**Then** I see the full inquiry: date, sender name, sender email, vendor name, full message  

### Acceptance criteria
- [ ] Full message is shown (not truncated)
- [ ] Sender email is a tappable mailto link on mobile
- [ ] "Back to inquiries" navigation is clear

---

## SCENARIO 9 — Delete an inquiry

**Given** I am on the admin Inquiries page  
**And** I see an inquiry I want to remove  
**When** I tap "Delete" on that inquiry row  
**Then** I see a confirmation: "Delete this inquiry? This cannot be undone."  
**When** I confirm  
**Then** the inquiry is removed from the list  
**And** the total inquiry count decreases by 1  

### Acceptance criteria
- [ ] Deletion requires explicit confirmation — no accidental delete
- [ ] Deleted inquiries cannot be recovered
- [ ] If the deleted inquiry was the last one, the empty state is shown: "No inquiries yet"

---

## SCENARIO 8 — Receive email notification for a new inquiry

**Given** a visitor submits an inquiry to any vendor  
**Then** the admin receives an email notification  
**And** the email shows: vendor name, sender name, sender email, message  

### Acceptance criteria
- [ ] Email is sent within 1 minute of submission
- [ ] Email is sent to the admin's configured address (James's email)
- [ ] Email subject includes the vendor name: "New inquiry for Amber Light Studio"
- [ ] Email body contains the full message and a link to the admin inquiries panel
- [ ] If email delivery fails, the inquiry is still saved in the database (email failure does not cause data loss)
