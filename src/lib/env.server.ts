import "server-only";
import { z } from "zod";

const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  CREATOR_TOKEN_PEPPER: z.string().min(32),
  VISITOR_HASH_SECRET: z.string().min(32),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

export function getServerEnv(): ServerEnv {
  const parsed = serverEnvSchema.safeParse({
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
    CREATOR_TOKEN_PEPPER: process.env.CREATOR_TOKEN_PEPPER,
    VISITOR_HASH_SECRET: process.env.VISITOR_HASH_SECRET,
  });

  if (!parsed.success) {
    throw new Error(
      "Missing or invalid server-only environment variables. Check SUPABASE_SERVICE_ROLE_KEY, CREATOR_TOKEN_PEPPER, and VISITOR_HASH_SECRET."
    );
  }

  return parsed.data;
}
