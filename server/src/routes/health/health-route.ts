import { env } from "@server/env.ts";
import Elysia from "elysia";

export const healthRoute = new Elysia({
	prefix: "/health",
}).get("/", () => {
	return {
		status: "OK",
		message: "Server is healthy",
		version: env.VERSION,
		timestamp: new Date().toISOString(),
	};
});
