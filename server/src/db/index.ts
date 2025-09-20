import * as schema from "@server/db/schemas/index.ts";

import { env } from "@server/env";
import { drizzle } from "drizzle-orm/node-postgres";

export const db = drizzle(env.DATABASE_URL, {
	schema,
});
