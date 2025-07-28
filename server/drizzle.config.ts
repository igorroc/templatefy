import { defineConfig } from "drizzle-kit";

import { env } from "@server/env";

export default defineConfig({
	dbCredentials: {
		url: env.DATABASE_URL,
	},
	dialect: "postgresql",
	schema: "./src/db/schemas",
	out: "./drizzle",
});
