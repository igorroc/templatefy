import staticPlugin from "@elysiajs/static";
import { Elysia, file } from "elysia";
import { CacheControl, cacheControl } from "elysiajs-cdn-cache";

export const SpaClientController = new Elysia({
	name: "spa-client-controller",
})
	.use(cacheControl("Cache-Control"))
	.use(
		staticPlugin({
			prefix: "/",
			assets: "public",
			alwaysStatic: true,
		}),
	)
	.get("/*", ({ cacheControl }) => {
		cacheControl.set(
			"Cache-Control",
			new CacheControl()
				.set("public", true)
				.set("max-age", 3600)
				.set("s-maxage", 7200),
		);

		return file("public/index.html");
	});
