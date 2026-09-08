const { z } = require("zod");

// Create a ValidationError class
class ValidationError extends Error {
  constructor(issues) {
    super("Validation failed");
    this.name = "ValidationError";
    this.statusCode = 422;
    this.issues = issues;
  }
}

class NotFoundError extends Error {
  constructor(resource = "Resource") {
    super(`${resource} not found`);
    this.name = "NotFoundError";
    this.statusCode = 404;
    this.resource = resource;
  }
}

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Reusable ObjectId schema
const objectIdSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId");

const taskParamsSchema = z.object({
  taskId: objectIdSchema,
});

function validateBody(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(new ValidationError(result.error.issues));
    }
    req.body = result.data; // parsed/coerced/defaulted data replaces the raw body
    next();
  };
}

function validateParams(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.params);
    if (!result.success) {
      return next(new ValidationError(result.error.issues));
    }
    req.params = result.data;
    next();
  };
}

// Usage
router.post("/tasks", validateBody(createTaskSchema), (req, res) => {
  // req.body is now guaranteed to match createTaskSchema's shape
});

router.get(
  "/tasks/:taskId",
  validateParams(taskParamsSchema),
  asyncHandler(async (req, res, next) => {
    const task = await Task.findById(req.params.taskId);
    if (!task) {
      return next(new NotFoundError("Task"));
    }
    res.json(task);
  }),
);

// Error handler middleware
function errorHandler(err, req, res, next) {
  if (err instanceof ValidationError) {
    return res.status(err.statusCode).json({
      error: err.name,
      details: err.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    });
  }
  if (err instanceof NotFoundError) {
    return res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
    });
  }

  // fallback for anything else (DB errors, thrown exceptions, etc.)
  console.error(err);
  return res.status(err.statusCode || 500).json({
    error: "InternalError",
    message: "Something went wrong",
  });
}

app.use(errorHandler);
