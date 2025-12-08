#!/usr/bin/env bun

/**
 * DESCRIPTION:
 *   Cross-platform script to start the build executable.
 *   Automatically detects the platform and runs the appropriate binary.
 *
 * PLATFORM SUPPORT:
 *   - Windows: Executes the server exe
 *   - Linux/macOS: Executes the server binary
 *
 * USAGE:
 *   bun scripts/build/start.ts           # Start the server
 *   bun scripts/build/start.ts --verbose # Start with verbose output
 */

import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import chalk from "chalk";
import { program } from "commander";

const rootDir = resolve(import.meta.dir, "..", "..");
const distDir = join(rootDir, "dist");

/**
 * Detects the platform and returns the appropriate server executable path
 */
function getServerExecutable(): string {
	const platform = process.platform;

	if (platform === "win32") {
		return join(distDir, "server.exe");
	}

	return join(distDir, "server");
}

/**
 * Checks if the server executable exists
 */
function checkExecutableExists(executablePath: string): boolean {
	if (!existsSync(executablePath)) {
		console.error(
			chalk.red(`\n❌ Server executable not found at: ${executablePath}`),
		);
		console.error(
			chalk.yellow("\n💡 Hint: Run 'bun run build' to build the server first.\n"),
		);
		return false;
	}
	return true;
}

/**
 * Starts the server executable
 */
async function startServer(verbose = false): Promise<void> {
	const executablePath = getServerExecutable();

	if (verbose) {
		console.log(chalk.blue(`\n🔍 Platform: ${process.platform}`));
		console.log(chalk.blue(`📂 Executable: ${executablePath}\n`));
	}

	if (!checkExecutableExists(executablePath)) {
		process.exit(1);
	}

	console.log(chalk.green("🚀 Starting IntegraFy server...\n"));

	try {
		// Use Bun.spawn to execute the server
		const proc = Bun.spawn([executablePath], {
			stdout: "inherit",
			stderr: "inherit",
			stdin: "inherit",
		});

		// Wait for the process to complete
		const exitCode = await proc.exited;

		if (exitCode !== 0) {
			console.error(chalk.red(`\n❌ Server exited with code ${exitCode}\n`));
			process.exit(exitCode);
		}
	} catch (error) {
		console.error(chalk.red(`\n❌ Failed to start server: ${error}\n`));
		process.exit(1);
	}
}

// CLI Setup
program
	.name("start-server")
	.description("Start the server executable (cross-platform)")
	.version("1.0.0");

program
	.option("-v, --verbose", "Enable verbose output", false)
	.action(async (options) => {
		await startServer(options.verbose);
	});

// Parse command line arguments
program.parse();
