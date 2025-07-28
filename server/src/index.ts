import { runApp } from "@server/app.ts";
import { runMigrate } from "@server/db/migrations.ts";
import pc from "picocolors";

const DRIZZLE_VERSION = import.meta.require("drizzle-orm/package.json").version;
const ELYSIA_VERSION = import.meta.require("elysia/package.json").version;

async function main() {
	const startTime = performance.now();

	// Clear the console screen on start
	// process.stdout.write("\x1Bc\n");

	try {
		await runMigrate(startTime, DRIZZLE_VERSION);
		runApp(startTime, ELYSIA_VERSION);
	} catch (error) {
		console.error(pc.red(" ❌  Error starting the server:"));
		console.error(error);
		process.exit(1);
	}
}

main().then(() => {
	console.log(pc.green(" ✅  Server started successfully"));
});
