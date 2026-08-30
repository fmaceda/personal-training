import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// CONFIGURATION MIDDLEWARES
// ==========================================
// Logging middleware
app.use((req, res, next) => {
  // Capture initial data
  const timestamp = new Date().toISOString();
  const { method, originalUrl } = req;
  const startHrTime = process.hrtime(); // High-precision time meter

  // Listens when the response is sent to the client
  res.on("finish", () => {
    // Calculates the time spent in milliseconds
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = (
      elapsedHrTime[0] * 1000 +
      elapsedHrTime[1] / 1e6
    ).toFixed(2);

    const statusCode = res.statusCode;

    // Print the log cleanly
    console.log(
      `[${timestamp}] ${method} ${originalUrl} - Status: ${statusCode} (${elapsedTimeInMs}ms)`,
    );
  });

  next();
});

// Auth middleware
app.use((req, res, next) => {
  const apiKey = req.get("X-Api-Key");

  if (!apiKey) {
    return res.status(401).json({
      error: "Unauthorized",
      message: "'X-Api-Key' header is required.",
    });
  }

  if (apiKey !== "hard-coded-api-key") {
    return res.status(403).json({
      error: "Forbidden",
      message: "The provided 'X-Api-Key' is not valid.",
    });
  }

  next();
});

// It allows Express understand JSON natively in the request's body (POST/PUT)
app.use(express.json());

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
let nextId = TODOS.length + 1;

// ==========================================
// ROUTES DEFINITION
// ==========================================
// GET /async - Async route to test try/catcch + next(err) pattern
app.get("/async/todos/:todoId", async (req, res, next) => {
  try {
    const { todoId } = req.params;

    if (!/^\d+$/.test(todoId)) {
      return res.status(400).json({
        error: "Bad Request",
        message: `Invalid Todo id: ${todoId}`,
      });
    }

    throw new Error("simulated failure");
  } catch (err) {
    next(err);
  }
});

// GET /todos -> 200, full list as JSON
app.get("/todos", (req, res, next) => {
  return res.status(200).json({
    success: true,
    data: TODOS,
  });
});

// GET /todos/:id -> 200 + todo, or 404 if not found
app.get("/todos/:todoId", (req, res, next) => {
  const { todoId } = req.params;

  if (!/^\d+$/.test(todoId)) {
    return res.status(400).json({
      error: "Bad Request",
      message: `Invalid Todo id: ${todoId}`,
    });
  }

  const todo = TODOS.find((t) => t.id === Number(todoId));

  if (!todo) {
    return res.status(404).json({
      error: "Not Found",
      message: `Todo with id: ${todoId} not found.`,
    });
  }

  return res.status(200).json({
    success: true,
    data: todo,
  });
});

// POST /todos -> body { "title": "..." }. Creates a todo, 201 ] created object: 400 if tittle missing/invalid
app.post("/todos", (req, res, next) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({
      error: "Bad Request",
      message:
        "The 'title' property is required and must be a non-empty string.",
    });
  }

  const todo = {
    id: nextId++,
    title,
  };
  TODOS.push(todo);

  res.status(201).json({
    success: true,
    data: todo,
  });
});

app.delete("/todos/:todoId", (req, res, next) => {
  const { todoId } = req.params;

  if (!/^\d+$/.test(todoId)) {
    return res.status(400).json({
      error: "Bad Request",
      message: `Invalid Todo id: ${todoId}`,
    });
  }

  const todo = TODOS.find((t) => t.id === Number(todoId));

  if (!todo) {
    return res.status(404).json({
      error: "Not Found",
      message: `Todo with id: ${todoId} not found.`,
    });
  }

  TODOS = TODOS.filter((t) => t.id !== Number(todoId));

  return res.status(204).end();
});

// ==========================================
// ERROR HANDLERS (CATCH-ALL)
// ==========================================
// Manage 404 error (Route not found)
app.use((req, res, next) => {
  res.status(404).json({
    error: "Not Found",
    message: "Resource not found",
  });
});

// Error Handling for malformed JSON
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Bad Request",
      message: "The request body contains malformed JSON.",
    });
  }

  next(err);
});

// Global error handling (500)
app.use((err, req, res, next) => {
  console.error(err.stack); // Registers the error in the console
  return res.status(500).json({
    error: "Server Error",
    message: "Something went wrong internally in the server.",
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en: http://localhost:${PORT}`);
});
