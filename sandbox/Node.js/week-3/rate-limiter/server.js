import express from "express";
import { isAllowed, getRetryAfterSeconds } from "./rate-limiter-middleware.js";

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// MIDDLEWARES
// ==========================================
// It allows Express understand JSON natively in the request's body (POST/PUT)
app.use(express.json());

// Rate limiter middleware
app.use((req, res, next) => {
  // Capture the client IP to use it as client id
  const clientId = req.ip;

  if (!isAllowed(clientId)) {
    const retryAfterSeconds = getRetryAfterSeconds(clientId);
    return res.status(429).set("Retry-After", retryAfterSeconds).json({
      error: "Too Many Requests",
      message: "Rate limit exceeded. Please try again later.",
    });
  }

  next();
});

// ==========================================
// STORE AND GLOBAL VARIABLES
// ==========================================
let TODOS = [
  {
    id: 1,
    title: "Todo 1",
  },
  {
    id: 2,
    title: "Todo 2",
  },
  {
    id: 3,
    title: "Todo 3",
  },
];

// GET /todos -> 200, full list as JSON
app.get("/todos", (req, res, next) => {
  return res.status(200).json({
    success: true,
    data: TODOS,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});
