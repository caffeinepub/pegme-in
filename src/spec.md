# Specification

## Summary
**Goal:** Build Pegme.in as a responsive web app where customers can book on-demand party staff/services (₹550 per 3-hour slab) with add-ons, and partners can manage assigned fulfillment via a dashboard.

**Planned changes:**
- Create a customer-facing landing page explaining the concept and pricing, with a booking flow for butler/waiter (date + 3-hour time slab) and a pre-submit booking summary.
- Implement backend models + APIs to create/list bookings and persist: service type, date/time slab, address/location, customer contact info, notes, and a status lifecycle.
- Add booking add-ons: Party Essentials multi-select (mini heating console, water dispenser, disposables) and Food Combos (veg platter / non-veg platter / none) plus a “Menu items (coming soon)” placeholder; persist selections on the booking and display in details.
- Add post-booking WhatsApp handoff via wa.me deep link prefilled with booking reference and a prompt to paste the party purchase/items list.
- Add “Organizing Essentials” request flow (service category selections + free-text requirements) with storage and visibility in a customer “My Bookings / My Requests” area.
- Add Internet Identity authentication with role-based access for customers vs partners (customers see only their own data; partners access only assigned jobs).
- Build partner onboarding/registry to create/edit partner profiles (category/type, contact details, service categories, availability fields) and persist per owning principal.
- Build a partner dashboard listing assigned jobs and allowing timestamped fulfillment status updates (Accepted, On the way, Started, Completed), visible to customers in booking details.
- Provide a protected internal assignment UI to manually assign a booking/request to a registered partner, enabling customer/partner synchronization.
- Apply a cohesive, non-default visual theme consistently across customer and partner areas, and render static brand assets from `frontend/public/assets/generated`.

**User-visible outcome:** Customers can sign in, book a butler/waiter for a chosen 3-hour slab (₹550), add essentials/food combos, submit organizing requests, view status/history in “My Bookings / My Requests,” and hand off their list via WhatsApp link; partners can sign in, register a profile, see assigned work, and update fulfillment statuses after internal assignment.
