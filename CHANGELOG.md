# @revealui-studio/agency

## 0.3.7

### Patch Changes

- ecc3e36: Protect Checkout-backed reservations during delayed payments, use conditional Calendar transitions, persist owner-notice delivery, and enforce current telemetry consent with URL redaction. Add shared consultation quota checks and documented hosted acceptance requirements.

## 0.3.6

### Patch Changes

- 5d530a2: Lock Consultation book Domain add-on and Google Meet copy.
- 8bb1a68: Use the maintained Consultation deliverable across the offer, booking, confirmation, calendar invite, process page, and checklist. Keep optional domain-pack work separate from payment and scheduling confirmation.
- 8bb1a68: Persist private consultation notes and the recommended next step through the maintained content API, with verified paid-booking and buyer identity, revision publication, authenticated client access, and explicit revocation. Reconcile verified refunds and Calendar cancellation, retaining session notes while partial refunds pause optional domain-pack material for review. Remove the process-local pack registry from client fulfillment and retain public examples only for the demo tenant.
  
  Attach and detach eligible consultation domains through the shared provider-verified content owner, preserving pending DNS instructions without reporting attachment or delivery. Resolve client hosts from current persisted mappings and redirect to the authenticated central viewer without forwarding credentials or serving demo material.
- Price Consultation per hour in the homepage offer data, and describe Pilot as one receipted action the buyer operates.

## 0.3.5

### Patch Changes

- Lead the Studio homepage with delivered ownership, inspectable source and a defined scope. Keep accurate independent-assessment status and the SOC 2 journey in expandable FAQs, and link the checklist to that shared FAQ instead of repeating Studio certification status.

## 0.3.4

### Patch Changes

- e3ecd00: Assess the approved Consultation cancellation, rescheduling, and domain-pack policy in the existing owner booking action. Keep eligibility separate from owner fulfillment and document the required notice and history evidence.

  Use the published shared inquiry contract for Studio contact and checklist forms, reject invalid payloads before sending, and report server-confirmed acceptance separately from delivery and response-time aims.

## 0.3.3

### Patch Changes

- 5403230: Read the Launch list from published `@revealui/contracts` 0.12.0 and export the Adapter add-on at $2,497.
- 743e0ce: Add the Studio blog at /blog. Blog is on Studio. Docs are product reference.
- c526c2c: Serve the transparent Circuit-R on the default favicon and Open Graph card. Keep the navy plate only on the iOS apple-touch adapter.

## 0.3.2

### Patch Changes

- 8638ac5: Book a Consultation uses the RevealUI booking calendar and form primitives.

## 0.3.1

### Patch Changes

- b058246: Consultation network book links put the domain pack on Checkout and zero that line with a Stage B coupon. Strangers keep the optional paid add-on.

## 0.3.0

### Minor Changes

- Send the Workspace impersonation subject on the calendar service-account JWT. OAuth refresh stays preferred.
- Add Consultation booking through a Stripe Checkout Session, then Calendar and Meet.
- Add Stage B share fields (custom domain and chrome level) and the $297 Consultation add-on.

### Patch Changes

- Omit payment_method_types on Consultation Checkout so dynamic methods and wallets can surface, and harden the book, success, and cancel pages for narrow viewports.
- Resolve the share-host import in the Vite build.
