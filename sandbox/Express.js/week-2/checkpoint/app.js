import express from "express";
import config from "./config/environment.js";

import eventStore from "./services/eventStore.js";
import userStore from "./services/userStore.js";

import helmet from "helmet";
import rateLimit from "express-rate-limit";
import compression from "compression";
import validateBody from "./middlewares/validateBody.js";
import errorHandler from "./middlewares/errorHandler.js";
import createAuthMiddleware from "./middlewares/createAuthMiddleware.js";
import checkOwnership from "./middlewares/checkOwnership.js";

import NotFoundError from "./errors/NotFoundError.js";
import AuthorizationError from "./errors/UnauthorizedError.js";

import eventSchema from "./schemas/eventSchema.js";
import rsvpSchema from "./schemas/rsvpSchema.js";

import JWTUtils from "./utils/JWTUtils.js";

const jwtUtils = new JWTUtils(config.auth.jwtSecret, config.auth.jwtExpiresIn);
const authenticateToken = createAuthMiddleware(jwtUtils);

const app = express();

app.use(helmet()); // Security middleware
app.use(express.json()); // Middleware to parse JSON bodies
app.use(compression()); // Middleware to compress responses

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // 5 attempts per window per IP
  standardHeaders: true,
  legacyHeaders: false,
});

// POST /login - Authenticate user and return a JWT
app.post("/login", loginLimiter, (req, res, next) => {
  const user = userStore.verifyCredentials(req.body.email, req.body.password);

  if (!user) {
    return next(
      new AuthorizationError(
        "Invalid email or password. Please check your credentials and try again.",
      ),
    );
  }

  const token = jwtUtils.generateToken({ email: user.email, role: user.role });
  res.json({ token });
});

// GET /events - List all events
app.get("/events", (req, res) => {
  // UMCOMMENT THE FOLLOWING LINE TO VERIFY CLUSTER WORKERS ARE SERVING REQUESTS
  // res.set("X-Worker-Pid", String(process.pid)); // TEMP: cluster verification only
  const events = eventStore.getAll();
  res.json(events);
});

// POST /events - Create an event (title, description, date, location)
app.post(
  "/events",
  authenticateToken,
  validateBody(eventSchema),
  (req, res) => {
    const { title, description, date, location } = req.body;
    const userEmail = req.user.email; // Assuming the token contains the user's email
    const newEvent = eventStore.create({
      title,
      description,
      date,
      location,
      createdBy: userEmail,
    });
    res.status(201).json(newEvent);
  },
);

// PUT /events/:id - Update an event (title, description, date, location)
app.put(
  "/events/:id",
  authenticateToken,
  checkOwnership(eventStore, "Event"),
  validateBody(eventSchema),
  (req, res, next) => {
    const { id } = req.params;
    const { title, description, date, location } = req.body;
    const userEmail = req.user.email;
    const updatedEvent = eventStore.update(id, {
      title,
      description,
      date,
      location,
      updatedBy: userEmail,
    });
    if (!updatedEvent) {
      return next(new NotFoundError("Event"));
    }
    res.json(updatedEvent);
  },
);

// DELETE /events/:id - Delete an event
app.delete(
  "/events/:id",
  authenticateToken,
  checkOwnership(eventStore, "Event"),
  (req, res, next) => {
    const { id } = req.params;
    const deleted = eventStore.delete(id);
    if (!deleted) {
      return next(new NotFoundError("Event"));
    }
    res.status(204).send(); // No content
  },
);

// POST /events/:id/rsvps - RSVP to an event (name, email, response)
app.post(
  "/events/:id/rsvps",
  authenticateToken,
  validateBody(rsvpSchema),
  (req, res, next) => {
    const { id } = req.params;
    const { name, email, response } = req.body;
    const event = eventStore.getById(id);
    if (!event) {
      return next(new NotFoundError("Event"));
    }
    if (!event.rsvps) {
      event.rsvps = [];
    }
    event.rsvps.push({ name, email, response });
    res.status(201).json({ message: "RSVP added", rsvps: event.rsvps });
  },
);

// Error handler middleware
app.use(errorHandler);

export default app;
