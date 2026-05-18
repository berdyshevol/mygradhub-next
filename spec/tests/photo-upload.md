# Photo Upload & Gallery — Behavior Tests

_Feature: Uploading and managing photos on the graduation profile_

---

## SCENARIO 1 — Upload a single photo

**Given** I am logged in and have a graduation profile  
**And** I am on the Dashboard  
**When** I tap "Add photos"  
**Then** I am taken to the photo upload screen  
**When** I select one photo from my device  
**Then** the photo uploads and appears in my gallery  
**And** I am returned to the Dashboard where the photo is visible in the grid  

### Acceptance criteria
- [ ] Accepted formats: JPG, PNG, WEBP, HEIC
- [ ] Maximum file size per photo: 10 MB
- [ ] Upload shows a progress indicator
- [ ] On success, photo appears immediately in the gallery grid
- [ ] Photo also appears on the public shareable page

---

## SCENARIO 2 — Upload multiple photos at once

**Given** I am on the photo upload screen  
**When** I select 5 photos from my device at once  
**Then** all 5 upload with individual progress indicators  
**And** all 5 appear in my gallery when complete  

### Acceptance criteria
- [ ] Multi-select is supported (iOS photo picker, Android, and desktop file picker)
- [ ] Uploads run in parallel where possible
- [ ] If one file fails (wrong format or too large), the others still complete
- [ ] Failed files show an individual error with the filename
- [ ] Maximum total photos per graduation profile: 50. Attempting to upload beyond this limit shows: "You've reached the 50-photo limit"

---

## SCENARIO 3 — Upload a file that is too large

**Given** I am on the photo upload screen  
**When** I select a file that is larger than 10 MB  
**Then** I see an error: "This file is too large. Maximum size is 10 MB."  
**And** the file is not uploaded  

### Acceptance criteria
- [ ] Validation happens before the upload begins (client-side check)
- [ ] Other selected files (within size limit) still upload successfully
- [ ] Error message names the specific file that was rejected

---

## SCENARIO 4 — Upload an unsupported file type

**Given** I am on the photo upload screen  
**When** I select a `.pdf` or `.gif` file  
**Then** I see an error: "Unsupported file type. Please upload a JPG, PNG, WEBP, or HEIC file."  
**And** the file is not uploaded  

### Acceptance criteria
- [ ] File type check happens on the client before upload
- [ ] The file picker should filter for image types by default, but server-side validation also runs

---

## SCENARIO 5 — Delete a photo

**Given** I have photos in my gallery  
**And** I am on the photo management screen  
**When** I tap the delete icon on a photo  
**Then** I see a confirmation: "Remove this photo?"  
**When** I confirm  
**Then** the photo is removed from my gallery  
**And** it no longer appears on the public graduation page  

### Acceptance criteria
- [ ] Deletion requires confirmation — no accidental delete
- [ ] Photo is removed from storage (not just hidden)
- [ ] Gallery grid updates immediately after deletion
- [ ] Public page no longer shows the deleted photo

---

## SCENARIO 6 — Gallery shows correct photo count

**Given** I have uploaded 12 photos  
**When** I view the Dashboard  
**Then** the gallery section shows "Your gallery · 12 photos"  
**And** when I view the public page  
**Then** it shows "12 photos"  

### Acceptance criteria
- [ ] Count is accurate and updates after any upload or deletion
- [ ] Zero photos: gallery section is hidden on the public page; Dashboard shows the upload prompt

---

## SCENARIO 7 — Photos persist across sessions

**Given** I have uploaded photos and logged out  
**When** I log back in  
**Then** all my previously uploaded photos are still in my gallery  

### Acceptance criteria
- [ ] Photos are stored in persistent cloud storage (Supabase Storage)
- [ ] Photos are not session-dependent
