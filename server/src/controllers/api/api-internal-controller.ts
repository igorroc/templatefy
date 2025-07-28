import cors from "@elysiajs/cors";
import { env } from "@server/env.ts";
import { fileRoute } from "@server/routes/api/internal/file-route.ts";
import Elysia from "elysia";

export const ApiInternalController = new Elysia({
	name: "api-internal-controller",
	prefix: "/api/internal",
})
	.use(
		cors({
			origin: [env.ORIGIN, env.SPA_CLIENT_ORIGIN, env.SPA_ADMIN_ORIGIN],
			methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
			credentials: true,
			allowedHeaders: ["Content-Type", "Authorization"],
		}),
	)
	.use(fileRoute);
