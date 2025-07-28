import staticPlugin from "@elysiajs/static";
import { Elysia, file } from "elysia";

export const SpaClientController = new Elysia({
	name: "spa-client-controller",
})
	.use(
		staticPlugin({
			prefix: "/",
			alwaysStatic: true,
		}),
	)
	.get("/*", () => file("public/index.html"));
