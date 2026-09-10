import ValidationError from "../errors/ValidationError.js";
import NotFoundError from "../errors/NotFoundError.js";
import AuthorizationError from "../errors/UnauthorizedError.js";
import ForbiddenError from "../errors/ForbiddenError.js";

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

  if (err instanceof AuthorizationError) {
    return res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
    });
  }

  if (err instanceof ForbiddenError) {
    return res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
    });
  }

  // fallback for anything else (DB errors, thrown exceptions, etc.)
  console.error(err);
  return res.status(err.statusCode || 500).json({
    error: "InternalServerError",
    message: "An unexpected error occurred.",
  });
}

export default errorHandler;
