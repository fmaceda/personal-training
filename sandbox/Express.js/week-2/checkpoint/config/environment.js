import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { z } from "zod";

const env = process.env.NODE_ENV || "development";
const envPath = fileURLToPath(new URL(`../.env.${env}`, import.meta.url));
dotenv.config({ path: envPath });

// 1. Define a strict schema for your environment variables
const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.string().transform(Number).default("3000"),

  JWT_SECRET: z
    .string()
    .min(10, "JWT_SECRET must be at least 10 characters long"),
  JWT_EXPIRES_IN: z
    .string()
    .regex(
      /^(\d+[smhdwy])$/,
      "Must be a valid duration string (e.g., '1d', '2h')",
    )
    .default("1d"),
});

// 2. Parse process.env immediately
const result = envSchema.safeParse(process.env);

// 3. Fail fast with an incredibly detailed breakdown if validation fails
if (!result.success) {
  console.error(
    "❌ CRITICAL STARTUP ERROR: Invalid environment configuration:",
  );
  result.error.issues.forEach((issue) => {
    console.error(`   - [${issue.path.join(".")}]: ${issue.message}`);
  });
  process.exit(1);
}

// 4. Extract the cleanly parsed and coerced data
const envVars = result.data;

// 5. Structure your clean, fully typed config object
export default {
  env: envVars.NODE_ENV,
  port: envVars.PORT, // Safely guaranteed to be a number now
  auth: {
    jwtSecret: envVars.JWT_SECRET,
    jwtExpiresIn: envVars.JWT_EXPIRES_IN, // Guaranteed to match format like '1d'
  },
};
