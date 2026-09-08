import AuthorizationError from "../errors/UnauthorizedError.js";

const createAuthMiddleware = (jwtUtils) => {
  return (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
      return next(
        new AuthorizationError(
          "Missing token. Please provide a valid JWT in the Authorization header.",
        ),
      );
    }

    const result = jwtUtils.verifyToken(token);

    if (!result.valid) {
      if (result.error === "TokenExpired") {
        return next(
          new AuthorizationError(
            "Token has expired. Please log in again to obtain a new token.",
          ),
        );
      }
      return next(new AuthorizationError("Invalid token."));
    }

    req.user = result.payload;
    next();
  };
};

export default createAuthMiddleware;
