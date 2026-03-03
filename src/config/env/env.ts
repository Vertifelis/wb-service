import dotenv from "dotenv";
import { z } from "zod";
import fs from "fs";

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

  GOOGLE_APPLICATION_CREDENTIALS: z
    .string()
    .regex(/^(\.?\/)?([.a-zA-Z0-9_-]+\/)*([.a-zA-Z0-9_-]+)$/, {
      error: "Specify relative path to the file with API key",
    })
    .refine((path) => fs.statSync(path).isFile(), {
      error: "Can't find credentials file!",
    }),
  GOOGLE_APPLICATION_SHEET_IDS: z
    .string()
    .transform((value) => value.split(",").map(String))
    .pipe(
      z
        .string()
        .trim()
        .regex(/^([a-zA-Z0-9_-]+)$/)
        .array(),
    ),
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

  GOOGLE_APPLICATION_CREDENTIALS: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  GOOGLE_APPLICATION_SHEET_IDS: process.env.GOOGLE_APPLICATION_SHEET_IDS,
});

export default env;
