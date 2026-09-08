const jwt = require("jsonwebtoken");

// Login route
app.post(
  "/login",
  asyncHandler(async (req, res) => {
    const user = await verifyCredentials(req.body.email, req.body.password);
    const token = jwt.sign(
      { userId: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "15m" },
    );
    res.json({ token });
  }),
);

// Verify middleware
function verifyJWT(req, res, next) {
  const authHeader = req.headers.authorization; // "Bearer <token>"
  const token = authHeader?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Missing token" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET); // throws if invalid/expired
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

// requireAuth: just confirms verifyJWT actually populated req.user
function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ error: "Not authenticated" });
  }
  next();
}

// requireRole: checks req.user.role against the required role
function requireRole(role) {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ error: "Forbidden" });
    }
    next();
  };
}

app.get("/me", verifyJWT, (req, res) => {
  res.json({ userId: req.user.userId });
});

app.get(
  "/admin/me",
  verifyJWT,
  requireAuth,
  requireRole("admin"),
  (req, res) => {
    res.json({ userId: req.user.userId });
  },
);
