import dotenv from "dotenv";
dotenv.config();

import { z } from "zod";

const EnvSchema = z.object({
  PORT: z.coerce.number().default(3000),
  CLIENT_ORIGIN: z.string().default("http://localhost:5173"),

  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string().min(1),

  EDAMAM_APP_ID: z.string().min(1),
  EDAMAM_APP_KEY: z.string().min(1),
  OPENWEATHER_API_KEY: z.string().min(1),
  API_NINJAS_KEY: z.string().min(1),
});

export function getEnv() {
  const parsed = EnvSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error("❌ Invalid environment variables:");
    console.error(parsed.error.flatten().fieldErrors);

    throw new Error("Invalid environment variables");
  }

  return parsed.data;
}