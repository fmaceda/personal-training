import jwt from "jsonwebtoken";

class JWTUtils {
  constructor(secret = process.env.JWT_SECRET, expiresIn = "1h") {
    if (!secret) {
      throw new Error(
        "JWTUtils: It's required to provide a 'secret' for signing tokens.",
      );
    }
    this.secret = secret;
    this.expiresIn = expiresIn;
  }

  generateToken(payload) {
    if (typeof payload !== "object" || payload === null) {
      throw new Error("JWTUtils: The payload must be a valid object.");
    }
    return jwt.sign(payload, this.secret, { expiresIn: this.expiresIn });
  }

  verifyToken(token) {
    if (!token) {
      return { valid: false, error: "NoToken", payload: null };
    }
    try {
      const decoded = jwt.verify(token, this.secret);
      return { valid: true, error: null, payload: decoded };
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        return { valid: false, error: "TokenExpired", payload: null };
      }
      return { valid: false, error: "InvalidToken", payload: null }; // Return null if token is invalid or expired
    }
  }
}

export default JWTUtils;
