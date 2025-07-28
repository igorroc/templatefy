import { logger } from "@tqman/nice-logger";
import { Elysia } from "elysia";
import pc from "picocolors";

import serverTiming from "@elysiajs/server-timing";
import { SQLI } from "@server/security/sqli.ts";
import { Controllers } from "./controllers/index.ts";
import { env } from "./env.ts";
import { Jobs } from "./jobs/index.ts";
import { Routes } from "./routes/index.ts";
import { XSS } from "./security/xss.ts";

export const app = new Elysia({
	sanitize: (value) => Bun.escapeHTML(value),
})
	.use(
		logger({
			mode: "live",
			enabled: true,
			withTimestamp: true,
		}),
	)
	.use(serverTiming())
	.use(XSS())
	.use(SQLI())
	.use(Jobs)
	.use(Controllers)
	.use(Routes);

export function runApp(startTime: number, version: string) {
	app.listen(
		{
			port: env.PORT,
			hostname: env.HOSTNAME,
		},
		(server) => {
			const duration = performance.now() - startTime;

			console.log(
				` 🦊 ${pc.green(`${pc.bold("Elysia")} v${version}`)}  ${pc.gray("started in")} ${pc.bold(duration.toFixed(0))} ms\n`,
			);
			console.log(
				` ${pc.green(" ➜ ")} ${pc.bold("Server")}:   ${pc.cyan(String(server.url))}`,
			);
			console.log(
				` ${pc.green(" ➜ ")} ${pc.bold("Database")}: ${pc.cyan(env.DATABASE_URL)}`,
				"\n",
			);
		},
	);
}
