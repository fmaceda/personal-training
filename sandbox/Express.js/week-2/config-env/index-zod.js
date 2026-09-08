const path = require("path");
const dotenv = require("dotenv");
const { z } = require('zod');

const env = process.env.NODE_ENV || "development";
dotenv.config({ path: path.resolve(__dirname, `./.env.${env}`) });

// 1. Define a strict schema for your environment variables
const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform(Number).default('3000'),
  
  DB_HOST: z.string().min(1, "DB_HOST is required"),
  DB_PORT: z.string().transform((val) => {
    const parsed = parseInt(val, 10);
    if (isNaN(parsed)) throw new Error("Must be a valid number string");
    return parsed;
  }).default('5432'),
  DB_NAME: z.string().min(1, "DB_NAME is required"),
  DB_USER: z.string().min(1, "DB_USER is required"),
  DB_PASSWORD: z.string().min(1, "DB_PASSWORD is required"),
  
  JWT_SECRET: z.string().min(10, "JWT_SECRET must be at least 10 characters long"),
  JWT_EXPIRES_IN: z.string().regex(/^(\d+[smhdwy])$/, "Must be a valid duration string (e.g., '1d', '2h')").default('1d'),
});

// 2. Parse process.env immediately
const result = envSchema.safeParse(process.env);

// 3. Fail fast with an incredibly detailed breakdown if validation fails
if (!result.success) {
  console.error("❌ CRITICAL STARTUP ERROR: Invalid environment configuration:");
  result.error.issues.forEach((issue) => {
    console.error(`   - [${issue.path.join('.')}]: ${issue.message}`);
  });
  process.exit(1);
}

// 4. Extract the cleanly parsed and coerced data
const envVars = result.data;

// 5. Structure your clean, fully typed config object
exports.config = {
  env: envVars.NODE_ENV,
  port: envVars.PORT, // Safely guaranteed to be a number now
  db: {
    host: envVars.DB_HOST,
    port: envVars.DB_PORT, // Safely guaranteed to be a number now
    name: envVars.DB_NAME,
    user: envVars.DB_USER,
    password: envVars.DB_PASSWORD,
  },
  auth: {
    jwtSecret: envVars.JWT_SECRET,
    jwtExpiresIn: envVars.JWT_EXPIRES_IN, // Guaranteed to match format like '1d'
  },
};