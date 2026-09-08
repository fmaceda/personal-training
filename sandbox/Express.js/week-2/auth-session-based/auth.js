import express from "express";
const session = require("express-session");

const app = express();
const PORT = process.env.PORT || 3000;

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

app.use(
  session({
    secret: process.env.SESSION_SECRET, // signs the cookie so it can't be tampered with
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true, // JS can't read it (mitigates XSS token theft)
      secure: true, // only sent over HTTPS
      sameSite: "strict", // mitigates CSRF
      maxAge: 1000 * 60 * 60, // 1 hour
    },
    store: new RedisStore({ client: redisClient }), // server-side session storage
  }),
);

// Login route
app.post(
  "/login",
  asyncHandler(async (req, res) => {
    const user = await verifyCredentials(req.body.email, req.body.password);
    req.session.userId = user.id; // express-session persists this to the store
    res.json({ message: "Logged in" });
  }),
);

// Any later request
app.get("/me", (req, res) => {
  if (!req.session.userId)
    return res.status(401).json({ error: "Not authenticated" });
  res.json({ userId: req.session.userId });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});
