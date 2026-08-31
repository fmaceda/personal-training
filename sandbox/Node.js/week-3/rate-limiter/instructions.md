# Build 1 of 3: Rate Limiter

Design and implement a rate limiter for a backend API. It needs a function like isAllowed(clientId) that returns true if the request should be let through, false if it should be rejected. Assume it's used inside Express middleware, but implement the core logic as a standalone module first — we'll wire it into middleware after the core works.