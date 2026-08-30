import http from "node:http";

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

const getAllHandler = (res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  return res.end(JSON.stringify(TODOS));
};

const getByIdHandler = (res, todoId) => {
  if (Number.isNaN(Number(todoId))) {
    res.writeHead(400, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: `Invalid Todo id: ${todoId}`,
      }),
    );
  }

  const todo = TODOS.find((t) => t.id === Number(todoId));

  if (!todo) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: `Todo with id ${todoId} not found.`,
      }),
    );
  }

  res.writeHead(200, { "Content-Type": "application/json" });
  return res.end(JSON.stringify(todo));
};

const createHandler = (req, res) => {
  let data = "";

  // Listen for 'data' events to collect chunks (incoming buffers)
  req.on("data", (chunk) => {
    data += chunk;
  });

  // Listen for the 'end' event when the full body has arrived
  req.on("end", () => {
    try {
      // Parse the complete string into a JSON object
      const body = JSON.parse(data);

      if (
        !body.title ||
        typeof body.title !== "string" ||
        body.title.trim() === ""
      ) {
        res.writeHead(400, { "Content-Type": "application/json" });
        return res.end(
          JSON.stringify({
            error: "Bad Request",
            message:
              "The 'title' property is required and must be a non-empty string.",
          }),
        );
      }

      const todo = {
        id: nextId++,
        title: body.title,
      };
      TODOS.push(todo);

      // Success Response
      res.writeHead(201, { "Content-Type": "application/json" });
      return res.end(
        JSON.stringify({
          success: true,
          todo,
        }),
      );
    } catch (error) {
      // Handle invalid JSON payload
      res.writeHead(400);
      return res.end(JSON.stringify({ error: "Invalid JSON format" }));
    }
  });

  // Error handling
  req.on("error", (err) => {
    console.error("Something went wrong: ", err);
  });
};

const deleteHandler = (res, todoId) => {
  if (Number.isNaN(Number(todoId))) {
    res.writeHead(400, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: `Invalid Todo id: ${todoId}`,
      }),
    );
  }

  const todo = TODOS.find((t) => t.id === Number(todoId));

  if (!todo) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: `Todo with id ${todoId} not found.`,
      }),
    );
  }

  TODOS = TODOS.filter((t) => t.id !== Number(todoId));

  res.writeHead(204);
  return res.end();
};

const server = http.createServer((req, res) => {
  const [path, _] = req.url.split("?");

  const endpointParts = path.split("/").filter((p) => p.trim().length > 0);
  // Validate endpoint parts. For the 4 cases, it should have 1 or 2 parts only
  if (endpointParts.length < 1 || endpointParts.length > 2) {
    res.writeHead(404, { "Content-Type": "application/json" });
    return res.end(
      JSON.stringify({
        message: "Invalid URL",
      }),
    );
  }

  // GET /todos -> 200, full list as JSON
  if (
    req.method === "GET" &&
    endpointParts.length === 1 &&
    endpointParts[0].localeCompare("todos") === 0
  ) {
    return getAllHandler(res);
  }

  // GET /todos/:id -> 200 + todo, or 404 if not found
  if (
    req.method === "GET" &&
    endpointParts.length === 2 &&
    endpointParts[0].localeCompare("todos") === 0
  ) {
    return getByIdHandler(res, endpointParts[1]);
  }

  // POST /todos -> body { "title": "..." }. Creates a todo, 201 ] created object: 400 if tittle missing/invalid
  if (
    req.method === "POST" &&
    endpointParts.length === 1 &&
    endpointParts[0].localeCompare("todos") === 0
  ) {
    return createHandler(req, res);
  }

  // DELETE /todos/:id -> 204 if deleted, or 404 if not found
  if (
    req.method === "DELETE" &&
    endpointParts.length === 2 &&
    endpointParts[0].localeCompare("todos") === 0
  ) {
    return deleteHandler(res, endpointParts[1]);
  }

  // Anything else (unkown route, or JSON that fails to parse, appropriate 4xx)

  res.writeHead(404, { "Content-Type": "application/json" });
  return res.end(
    JSON.stringify({
      message: "Route not found",
    }),
  );
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
