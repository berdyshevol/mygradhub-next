# Auth — Behavior Tests

_Feature: User authentication (Sign Up, Log In, Log Out, Forgot Password)_

---

## SCENARIO 1 — Sign up with email and password

**Given** I am on the Sign Up page  
**When** I fill in my name, a valid email, and a password of 8+ characters  
**And** I tap "Create account"  
**Then** my account is created  
**And** I am redirected to the Dashboard  
**And** I see a prompt to create my graduation page  

### Acceptance criteria
- [ ] Name, Email, Password fields are required — form cannot be submitted if any are empty
- [ ] Email must be a valid format (contains `@` and a domain)
- [ ] Password must be at least 8 characters; shorter passwords show an inline error
- [ ] On success, user is logged in and sent to `/dashboard`
- [ ] No email verification is required in V1 — account is active immediately
- [ ] A "welcome" state is shown if no graduation profile exists yet

---

## SCENARIO 2 — Sign up with Google

**Given** I am on the Sign Up page  
**When** I tap "Continue with Google"  
**And** I complete the Google OAuth flow  
**Then** my account is created (or linked if email already exists)  
**And** I am redirected to the Dashboard  

### Acceptance criteria
- [ ] Google OAuth completes without error
- [ ] If the Google email already has an account, user is logged in (not duplicated)
- [ ] On success, user lands on `/dashboard`

---

## SCENARIO 3 — Sign up with an email that already exists

**Given** I am on the Sign Up page  
**When** I enter an email that is already registered  
**And** I tap "Create account"  
**Then** I see an error: "An account with this email already exists"  
**And** I am not logged in  

### Acceptance criteria
- [ ] Error is shown inline below the email field
- [ ] Form is not cleared — user can correct the email without re-entering everything
- [ ] A "Log in instead" link is visible in or near the error

---

## SCENARIO 4 — Log in with correct credentials

**Given** I have an existing account  
**And** I am on the Log In page  
**When** I enter my email and correct password  
**And** I tap "Log in"  
**Then** I am logged in  
**And** I am redirected to my Dashboard  

### Acceptance criteria
- [ ] Both Email and Password fields are required
- [ ] On success, user lands on `/dashboard`
- [ ] Session persists across page refreshes and browser restarts

---

## SCENARIO 5 — Log in with wrong password

**Given** I am on the Log In page  
**When** I enter a valid email and an incorrect password  
**And** I tap "Log in"  
**Then** I see an error: "Incorrect email or password"  
**And** I remain on the Log In page  

### Acceptance criteria
- [ ] Error does not reveal whether the email exists (generic message)
- [ ] Password field is cleared; email field retains the entered value
- [ ] No account lockout in V1 (lockout is V2)

---

## SCENARIO 6 — Log in with Google

**Given** I am on the Log In page  
**When** I tap "Continue with Google"  
**And** I complete the Google OAuth flow  
**Then** I am logged in  
**And** I am redirected to my Dashboard  

### Acceptance criteria
- [ ] Works for accounts originally created via Google
- [ ] Works for accounts originally created via email if the email matches

---

## SCENARIO 7 — Access a protected page while logged out

**Given** I am not logged in  
**When** I navigate directly to `/dashboard`, `/dashboard/edit`, or `/bookmarks`  
**Then** I am redirected to the Log In page  
**And** after logging in I am sent back to the page I originally tried to visit  

### Acceptance criteria
- [ ] All authenticated routes redirect to `/login` when accessed without a session
- [ ] The original destination URL is preserved and restored after login

---

## SCENARIO 8 — Log out

**Given** I am logged in  
**When** I tap the settings icon and select "Log out"  
**Then** my session is ended  
**And** I am redirected to the Homepage  
**And** attempting to go back to `/dashboard` redirects me to Log In  

### Acceptance criteria
- [ ] Session cookie / token is cleared on logout
- [ ] No authenticated data is visible after logout

---

## SCENARIO 9 — Forgot password

**Given** I am on the Log In page  
**When** I tap "Forgot?"  
**Then** I am taken to the Forgot Password page  
**When** I enter my registered email and tap "Send reset link"  
**Then** I see a confirmation: "Check your email for a reset link"  
**And** I receive an email with a password reset link  

### Acceptance criteria
- [ ] Reset link is sent only if the email exists — but confirmation message shows regardless (no email enumeration)
- [ ] Reset link expires after 1 hour
- [ ] Following the link allows setting a new password and logs the user in
- [ ] Old password no longer works after reset

---

## SCENARIO 10 — Set a new password via reset link

**Given** I received a password reset email with a valid reset link
**When** I open the reset link
**Then** I am taken to a "Set new password" page
**When** I enter a new password of 8+ characters and confirm it
**And** I tap "Set password"
**Then** my password is updated
**And** I am logged in and redirected to `/dashboard`

### Acceptance criteria
- [ ] Reset link is only valid for 1 hour (consistent with Scenario 9)
- [ ] Reset link can only be used once — a second visit shows "This link has expired"
- [ ] New password must meet the same requirements as sign up (8+ characters)
- [ ] Old password no longer works after reset
- [ ] If the link has expired, a prompt to request a new reset link is shown
