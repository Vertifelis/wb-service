import dotenv from "dotenv";
import { z } from "zod";

dotenv.config({
  path: process.env.NODE_ENV === "test" ? ".env.test" : ".env",
  quiet: true,
});

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]),
  APP_PORT: z.string().regex(/^\d+$/).transform(Number),

  POSTGRES_HOST: z.string(),
  POSTGRES_PORT: z.string().regex(/^\d+$/).transform(Number),
  POSTGRES_DATABASE: z.string(),
  POSTGRES_USERNAME: z.string(),
  POSTGRES_PASSWORD: z.string(),

  WB_API_URL: z.url(),
  WB_API_KEY: z.jwt(),
  QUERY_SCHEDULE: z.string(),
});

const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  APP_PORT: process.env.APP_PORT,

  POSTGRES_HOST: process.env.POSTGRES_HOST,
  POSTGRES_PORT: process.env.POSTGRES_PORT,
  POSTGRES_DATABASE: process.env.POSTGRES_DATABASE,
  POSTGRES_USERNAME: process.env.POSTGRES_USERNAME,
  POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD,

  WB_API_URL: process.env.WB_API_URL,
  WB_API_KEY: process.env.WB_API_KEY,
  QUERY_SCHEDULE: process.env.QUERY_SCHEDULE,
});

export default env;
