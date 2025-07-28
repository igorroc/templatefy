import cors from "@elysiajs/cors";
import swagger from "@elysiajs/swagger";
import { usersRoute } from "@server/routes/api/v1/users-route.ts";
import Elysia from "elysia";

export const ApiV1Controller = new Elysia({
	name: "api-v1-controller",
	prefix: "/api/v1",
})
	.use(
		cors({
			origin: "*",
			methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
			credentials: true,
			allowedHeaders: [],
		}),
	)
	.use(swagger())
	.use(usersRoute);
