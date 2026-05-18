# Bookmarks — Behavior Tests

_Feature: Saving and managing bookmarked vendors (`/bookmarks`)_

---

## SCENARIO 1 — View saved vendors

**Given** I am logged in  
**And** I have bookmarked 3 vendors  
**When** I open `/bookmarks` or tap "Saved" in the tab bar  
**Then** I see all 3 saved vendors listed as cards  
**And** each card shows: photo, category, name, city, private note (if set)  

### Acceptance criteria
- [ ] Bookmarks page is only accessible when logged in
- [ ] Each saved vendor card links to that vendor's profile page
- [ ] Cards are shown in the order they were bookmarked (most recent first)
- [ ] Header shows the total count: "3 saved vendors"

---

## SCENARIO 2 — No bookmarks yet

**Given** I am logged in  
**And** I have not bookmarked any vendors  
**When** I open `/bookmarks`  
**Then** I see an empty state: "You haven't saved any vendors yet"  
**And** a link to the Vendor Directory is shown  

### Acceptance criteria
- [ ] Empty state is styled — not a blank screen
- [ ] "Browse vendors" link goes to `/vendors`

---

## SCENARIO 3 — Filter bookmarks by category

**Given** I have 5 bookmarked vendors across different categories  
**When** I tap the category chip "Photographer"  
**Then** only my bookmarked photographers are shown  
**When** I tap "All"  
**Then** all bookmarked vendors are shown again  

### Acceptance criteria
- [ ] Category chips show only categories present in the user's saved vendors
- [ ] Filtering is instant — no page reload
- [ ] "All" chip is always shown and selected by default

---

## SCENARIO 4 — Remove a vendor from bookmarks

**Given** I am on the Bookmarks page  
**And** I see a vendor I no longer want to save  
**When** I tap the filled bookmark icon on that vendor's card  
**Then** the vendor is removed from the list immediately  
**And** the total count decreases by 1  
**And** the bookmark icon on that vendor's card throughout the app becomes empty  

### Acceptance criteria
- [ ] Removal is instant (optimistic UI)
- [ ] No confirmation dialog required for removing a bookmark
- [ ] Removal is reflected everywhere: directory card, vendor profile page, bookmarks page
- [ ] If the last bookmark is removed, the empty state is shown

---

## SCENARIO 5 — Add a private note to a saved vendor

**Given** I am on the Bookmarks page  
**And** I have a vendor saved  
**When** I tap on the note area below a vendor card  
**And** I type a private note: "Loved her outdoor style, ask about package pricing"  
**Then** the note auto-saves after a brief pause (debounced, ~1 second)  
**And** a subtle "Saved" indicator confirms the save  
**And** the note is displayed on the vendor's bookmark card in italic serif style  

### Acceptance criteria
- [ ] Notes are private — only visible to the logged-in user, never to the vendor or public
- [ ] Notes auto-save after a 1-second pause in typing — no explicit save button required
- [ ] A "Saved" indicator briefly appears after auto-save completes
- [ ] Notes persist across sessions
- [ ] Maximum note length: 280 characters
- [ ] Notes can be edited or deleted
- [ ] If no note has been added, no note section is shown (not shown as empty)

---

## SCENARIO 6 — Bookmarks persist across sessions

**Given** I have bookmarked 5 vendors and logged out  
**When** I log back in  
**Then** all 5 bookmarks are still saved  
**And** any private notes are still attached  

### Acceptance criteria
- [ ] Bookmarks and notes are stored in the database, not in browser local storage
- [ ] Session expiry does not affect saved data
