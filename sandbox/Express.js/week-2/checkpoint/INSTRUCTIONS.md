Week 2 Checkpoint — verbal spec

Build the API surface for a small event-RSVP app:

- Any authenticated user can create an event (title, description, date, location).
- Any authenticated user can RSVP to an event.
- Only the event's creator can update or delete that event — not just "any admin," specifically the person who made it.
- Anyone (even logged out) can browse events and see who's RSVP'd.

Deliver, end-to-end:
1. The route/resource design (paths, nesting, HTTP verbs)
2. Correct status code for each meaningful outcome (success and failure cases)
3. Where validation middleware plugs in, and for which operations
4. The centralized error-handling shape (what error types you'd need)
5. The auth guard(s) — and specifically, how you'd enforce "only the creator can edit," since that's a different kind of check than anything we built today