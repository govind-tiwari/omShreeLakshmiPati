# 10 Conversion analysis

Evidence: [src/components/public/ContactFooter.jsx](../../../src/components/public/ContactFooter.jsx), [src/lib/db.js](../../../src/lib/db.js), [supabase/schema.sql](../../../supabase/schema.sql), raw/home.html.

## Conversion paths

| Path | State | Label | Problem |
|---|---|---|---|
| Enquiry form → `inquiries` table | `createInquiry` = `insert(v).select().single()`. Public role has an INSERT policy only. | F code; M production test | Supabase needs a SELECT policy for `.select()` after insert, so the request probably fails and the visitor sees "Failed to send message". **Owner must test once.** |
| Form validation | Only `name` is required. Phone and email are optional; no format check | F | A lead can arrive with no way to contact the person |
| Form accessibility | `<label>` not linked to inputs (no `htmlFor`/`id`) | F | Screen readers; tap targets |
| Owner notification | None in code; the owner must open the admin panel | F | Slow response to leads |
| Phone in contact block | Plain text, not a `tel:` link | F | Mobile users cannot tap to call from the main contact block (footer has `tel:` links) |
| WhatsApp button | `wa.me/917070996655`, in contact section only | F | Not visible on post pages without scrolling to the footer |
| Post pages | Text "Call 7070996655" in content is not a link | F | |
| CTAs | Hero "Get Free Quote" → `#contact` | F | OK |
| Tracking | None (no GA4/GTM) | F | No conversion data; lead sources unknown |

## Lead quality

Not measurable now. [M] The `inquiries` table and CRM data were not read.

## Recommendations [R]

| Priority | Change | Test |
|---|---|---|
| P0 | Fix the insert: remove `.select().single()` for the public form (no SELECT policy needed, nothing exposed) | Test on a local Supabase or a staging project; then one owner test on production |
| P0 | Install GA4 (owner creates the property; code adds the tag with `VITE_GA_ID`, only when set) and track `generate_lead` (form success), `click_to_call`, `click_whatsapp` | GA4 DebugView / Realtime |
| P1 | Require phone (10 digits, Indian format), link labels to inputs | Unit test of the validator; Lighthouse a11y |
| P1 | Make contact-block phone numbers `tel:` links; add "Call / WhatsApp" links in post pages | Manual tap test on mobile |
| P2 | Owner email/WhatsApp notification on new enquiry (Supabase webhook or Edge Function) | Owner receives a test message |
