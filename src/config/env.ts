import { env } from "cloudflare:workers";
import * as z from "zod";

const schema = z.object({
  DATABASE_URL: z.url(),
});

export const configEnv = schema.parse(env);
