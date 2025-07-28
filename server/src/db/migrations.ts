import * as path from "node:path";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import pc from "picocolors";

import { db } from "@server/db/index.ts";

export async function runMigrate(startTime: number, version: string) {
	const duration = performance.now() - startTime;

	console.log(
		` 💦 ${pc.yellow(`${pc.bold("Drizzle")}`)} v${version}  ${pc.gray("database migration started in")} ${pc.bold(duration.toFixed(0))} ms\n`,
	);

	try {
		await migrate(db, {
			migrationsFolder: path.join(__dirname, "..", "..", "drizzle"),
		});
		console.log(
			` 💦 ${pc.green(`${pc.bold("Drizzle")}`)} v${version}  ${pc.gray("database migration finished in")} ${pc.bold(
				duration.toFixed(0),
			)} ms\n`,
		);
	} catch (error) {
		console.error(
			` 💦 ${pc.red(`${pc.bold("Drizzle")}`)} v${version}  ${pc.gray("database migration failed in")} ${pc.bold(
				duration.toFixed(0),
			)} ms\n`,
		);
		throw error;
	}
}
