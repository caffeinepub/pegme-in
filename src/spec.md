# Specification

## Summary
**Goal:** Add a site-wide WhatsApp contact entry and ensure all booking-related WhatsApp links default to the business number 9667340704 (wa.me format with country code).

**Planned changes:**
- Update the `generateWhatsAppLink` helper so it defaults to `919667340704` when no phone number is provided, and ensure booking flows that call `generateWhatsAppLink(bookingId)` open chats to that number while keeping the existing prefilled booking message.
- Add a visible WhatsApp contact link/button to the shared app layout (header and/or footer) on all pages, linking to `https://wa.me/919667340704` (optionally with a simple greeting), opening in a new tab, with English labels and responsive behavior.

**User-visible outcome:** Users can see a WhatsApp contact option on every page and all booking-related WhatsApp buttons open a chat with the business WhatsApp number (+91 96673 40704).
