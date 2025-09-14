import { drizzle } from "drizzle-orm/node-postgres";

import { env } from "@server/env";
import * as schema from "@server/db/schemas/index.ts";

export const db = drizzle(env.DATABASE_URL, {
	schema,
});
