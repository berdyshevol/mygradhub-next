# Vendor Directory — Behavior Tests

_Feature: Browsing and filtering the vendor directory (`/vendors`)_

---

## SCENARIO 1 — Browse all vendors without filters

**Given** the vendor directory has vendors seeded by the admin  
**And** I am on the Vendor Directory page (logged in or not)  
**When** I open `/vendors` with no filters applied  
**Then** I see all vendors listed as cards  
**And** each card shows: photo thumbnail, category, name, city, specialty tags, bookmark button  

### Acceptance criteria
- [ ] Directory is accessible without login
- [ ] At least one vendor must be seeded before launch (admin responsibility)
- [ ] Vendor cards are sorted alphabetically by name by default
- [ ] Each card links to the corresponding Vendor Profile page

---

## SCENARIO 2 — Filter vendors by category

**Given** I am on the Vendor Directory page  
**When** I tap the category chip "Photographer"  
**Then** only vendors with category "Photographer" are shown  
**And** the result count updates (e.g. "4 photographers in Portland")  
**When** I tap "All"  
**Then** all vendors are shown again  

### Acceptance criteria
- [ ] Available categories (V1): All, Photographer, Florist, Catering, Venue, Cake, Music
- [ ] Filtering is instant — no page reload
- [ ] Result count reflects the filtered set
- [ ] Only categories with at least one vendor are shown as active chips (empty categories are greyed out or hidden)

---

## SCENARIO 3 — Filter vendors by city

**Given** I am on the Vendor Directory page  
**And** no city filter is active (all cities shown by default)  
**When** I tap the city selector and choose "Portland, OR"  
**Then** only vendors in Portland are shown  
**When** I select a different city  
**Then** only vendors in that city are shown  

### Acceptance criteria
- [ ] Default state is "All cities" — no city is pre-selected
- [ ] City selector shows a list of cities derived from seeded vendor data (not a hardcoded list)
- [ ] Filtering by city and category can be combined
- [ ] If no vendors match the combination, a "No vendors found" empty state is shown
- [ ] Selected city is shown in the UI (e.g., "Portland, OR")

---

## SCENARIO 4 — Search vendors by name or keyword

**Given** I am on the Vendor Directory page  
**When** I type "Amber" in the search bar  
**Then** only vendors whose name contains "Amber" are shown  

### Acceptance criteria
- [ ] Search is case-insensitive
- [ ] Search filters in real time as user types (debounced, ~300ms)
- [ ] Search can be combined with category and city filters
- [ ] Clearing the search restores the previous filtered results

---

## SCENARIO 5 — Bookmark a vendor from the directory

**Given** I am logged in  
**And** I am viewing the Vendor Directory  
**When** I tap the bookmark icon on a vendor card  
**Then** the icon fills (becomes solid terracotta)  
**And** the vendor is added to my Bookmarks  

### Acceptance criteria
- [ ] Bookmark state is visible immediately (optimistic update)
- [ ] Bookmark persists across sessions
- [ ] Tapping the filled bookmark icon removes the bookmark

---

## SCENARIO 6 — Bookmark attempt while logged out

**Given** I am NOT logged in  
**And** I am on the Vendor Directory  
**When** I tap the bookmark icon on a vendor card  
**Then** I see a prompt: "Log in to save vendors"  
**And** tapping it takes me to the Log In page  

### Acceptance criteria
- [ ] Unauthenticated users are not silently ignored — they see an actionable prompt
- [ ] After logging in, the user is returned to the directory (not homepage)

---

## SCENARIO 7 — No vendors match the filters

**Given** I filter by category "Music" and city "Eugene, OR"  
**And** no vendors match that combination  
**When** the filter is applied  
**Then** I see an empty state: "No vendors found in Eugene for Music"  
**And** a suggestion to clear filters or change city is shown  

### Acceptance criteria
- [ ] Empty state is styled (not a blank screen)
- [ ] "Clear filters" link resets category to "All" and city to default
- [ ] Empty state does not appear as a loading spinner stuck indefinitely

---

## SCENARIO 8 — Vendor directory has no vendors seeded yet

**Given** the admin has not yet added any vendors  
**When** I open `/vendors`  
**Then** I see an empty state: "No vendors yet — check back soon"  

### Acceptance criteria
- [ ] Empty state is styled — not a blank screen
- [ ] No category chips or city selector are shown when there are no vendors
- [ ] This state is expected only before launch; the admin must seed at least one vendor before going live
