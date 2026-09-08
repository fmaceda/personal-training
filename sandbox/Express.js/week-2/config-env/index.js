// config/index.js
const path = require("path");
const dotenv = require("dotenv");

const env = process.env.NODE_ENV || "development";
dotenv.config({ path: path.resolve(__dirname, `../.env.${env}`) });

// 1. Define your configuration object
const config = {
  env: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT, 10) || 3000,
  db: {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  },
};

// 2. Define which specific paths are strictly required
const requiredConfig = [
  { path: "db.host", value: config.db.host },
  { path: "db.name", value: config.db.name },
  { path: "db.user", value: config.db.user },
  { path: "db.password", value: config.db.password },
  { path: "auth.jwtSecret", value: config.auth.jwtSecret },
];

// 3. Validate and collect all missing fields
const missingFields = requiredConfig
  .filter((item) => !item.value)
  .map((item) => item.path);

// 4. Crash immediately with a clear message if anything is missing
if (missingFields.length > 0) {
  throw new Error(
    `❌ CRITICAL STARTUP ERROR: Missing required environment variables:\n` +
      missingFields.map((field) => `   - ${field}`).join("\n") +
      `\nPlease check your .env file or server environment.`,
  );
}

// 5. Export the validated object
exports.config = config;
