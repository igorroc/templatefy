import { env } from "@server/env";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
	dbCredentials: {
		url: env.DATABASE_URL,
	},
	dialect: "postgresql",
	schema: "./src/db/schemas",
	out: "./drizzle",
});
