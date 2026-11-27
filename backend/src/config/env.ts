import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),

  PORT: z.coerce.number().int().positive().default(3000),

  API_PREFIX: z.string().default("/api/v1").refine(
    (value) => value.startsWith("/"),
    "API_PREFIX must start with /"
  ),

  SUPABASE_URL: z.string().url(),

  SUPABASE_PUBLISHABLE_KEY: z
    .string()
    .min(1, "Supabase publishable key is required"),

  SUPABASE_SECRET_KEY: z
    .string()
    .min(1, "Supabase secret key is required"),
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const errors = result.error.issues.map((issue) => {
    return `${issue.path.join(".")}: ${issue.message}`;
  });

  throw new Error(
    `Environment configuration validation failed:\n${errors.join("\n")}`
  );
}

export const env = Object.freeze(result.data);