# Session Notes: Express — Session 4

**Date**: 2026-09-09

---

## Topics Reviewed

- **401 vs. 403 for an expired/invalid token — confirmed resolved** — reason from *authentication succeeded/failed*, not from the status code's name ("Forbidden" is a false cognate). An expired-but-otherwise-valid-signature token still never establishes identity for *this* request → 401, same bucket as "no token."
- **Express's synchronous-throw auto-catch vs. Express 5's promise auto-forwarding** — two separate facts: (1) Express's router has always wrapped handler invocation in an internal try/catch, so a plain synchronous `throw` reaches error middleware with no wrapper needed (true in Express 4 and 5); (2) Express 5 *specifically* also auto-forwards a rejected promise returned by a handler to `next(err)`, which is new and makes the `asyncHandler` wrapper pattern from Week 1 redundant in an Express-5 app going forward.
- **`helmet` — why it must run first in the middleware chain** — not just convention: if it ran later, a request that errors out early (e.g., fails body parsing) could get a response with no security headers at all. Running it first guarantees every response carries them.
  - *Example*: `app.use(helmet()); app.use(express.json());` — in that order, not reversed.
- **`helmet` default header values — verify, don't assume**: `X-Frame-Options` defaults to `SAMEORIGIN`, not the stricter `DENY`; `X-XSS-Protection` defaults to `"0"` (explicitly disabled) in modern helmet, not the old memorized `"1; mode=block"` — that legacy browser feature was later found to introduce its own vulnerabilities, so current best practice actively turns it off and relies on CSP instead.
  - *Example*: `expect(response.headers).toHaveProperty("x-frame-options", "SAMEORIGIN");`
- **Vitest 4's Node engine requirement vs. `express-rate-limit`'s** — a package-manager engine warning names the *specific* package that needs the newer Node range; don't assume it's whichever package you just installed. Vitest 4 needs Node `^20 || ^22 || >=24`; `express-rate-limit` only needs `>=16`.
- **`/login` as the rate-limit target, keyed by `req.ip`** — the credential-checking endpoint is the brute-force target; keying by IP (the library's default) is more robust than keying by the submitted email, since an attacker can vary the email but not as easily the IP.
- **`rateLimit(options)` returns the middleware directly — don't call it again** — `const loginLimiter = rateLimit({...})` already *is* the `(req, res, next)` middleware; writing `loginLimiter()` invokes it immediately with no arguments instead of registering it, which crashes asynchronously once the internal logic tries to call `next(error)` on an undefined `next`.
  - *Example*: `app.post("/login", loginLimiter, handler)` — no parentheses after `loginLimiter`.
- **Rate-limiter state is shared across tests unless isolated** — an in-memory rate limiter's counter persists for the life of the process; if other tests already called `/login` several times (e.g., via `beforeAll` logins elsewhere in the file), a naive "hit it N times, expect 429" test is contaminated by that leftover count.
  - *Example fix*: `vi.resetModules(); const { default: freshApp } = await import("../app.js");` inside the test — gets a brand-new `app`/`loginLimiter` instance with a zero counter.
- **Proving an exact boundary, not just "eventually true"** — asserting only the final response is `429` doesn't prove the limit is *5 specifically*; assert the first 5 responses are `401` and only the 6th is `429` to nail down the real boundary.

---

## Flagged for Recheck
*(Carried over from progress.md's "To revisit" section, if any — link back with [progress.md](../../../study-plans/Express/progress.md))*

- No new recurring gaps. **401-vs-403 is now confirmed genuinely resolved** — cold, unhinted re-check today, zero nudges — no longer an active weak area.
- Ongoing pattern (not a new one, and always self-corrected): first-pass test assertions tend to guess a value instead of checking the real one (helmet header defaults, error-handler message text, rate-limit boundary). Worth naming as a deliberate practice: write the assertion, run it, let the real output correct the guess.
- See [progress.md](../../../study-plans/Express/progress.md) Session 4 for full detail.
