import express from "express";
import config from "./config/environment.js";

import taskStore from "./services/taskStore.js";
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

import taskSchema from "./schemas/taskSchema.js";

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

const tasksRouter = express.Router();
tasksRouter.use(authenticateToken); // every /tasks route requires auth

// GET /tasks - List all tasks
tasksRouter.get("/", (req, res) => {
  const tasks = taskStore.getAll();
  res.json(tasks);
});

// GET /tasks/:id - Get a single task
tasksRouter.get("/:id", (req, res, next) => {
  const { id } = req.params;
  const task = taskStore.getById(id);
  if (!task) {
    return next(new NotFoundError("Task"));
  }
  res.json(task);
});

// POST /tasks - Create a task
tasksRouter.post("/", validateBody(taskSchema), (req, res) => {
  const { title, description, status } = req.body;
  const createdBy = req.user.email; // Assuming req.user is set by the auth middleware
  const newTask = taskStore.create({ title, description, status, createdBy });
  res.status(201).json(newTask);
});

// PUT /tasks/:id - Update a task (creator-only)
tasksRouter.put(
  "/:id",
  checkOwnership(taskStore, "Task"),
  validateBody(taskSchema),
  (req, res, next) => {
    const { id } = req.params;
    const { title, description, status } = req.body;
    const createdBy = req.user.email; // Assuming req.user is set by the auth middleware
    const updatedTask = taskStore.update(id, {
      title,
      description,
      status,
      createdBy,
    });
    if (!updatedTask) {
      return next(new NotFoundError("Task"));
    }
    res.json(updatedTask);
  },
);

// DELETE /tasks/:id - Delete a task (creator-only)
tasksRouter.delete(
  "/:id",
  checkOwnership(taskStore, "Task"),
  (req, res, next) => {
    const { id } = req.params;
    const deleted = taskStore.delete(id);
    if (!deleted) {
      return next(new NotFoundError("Task"));
    }
    res.status(204).send(); // No content
  },
);

app.use("/tasks", tasksRouter);

// Error handler middleware
app.use(errorHandler);

export default app;
