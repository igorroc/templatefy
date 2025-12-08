#!/usr/bin/env bun

/**
 * Drizzle Migration Generator - Server
 *
 * DESCRIPTION:
 *   CLI tool to generate Drizzle migrations with a user-provided name.
 *   Prompts for migration name or accepts it as parameter.
 *   Executes drizzle-kit generate.
 *
 * FEATURES:
 *   ✅ Optional --name parameter for CI/CD usage
 *   ✅ Interactive prompt for migration name when no parameter provided
 *   ✅ Executes drizzle-kit generate with custom name
 *   ✅ Captures stdout/stderr directly from OS
 *
 * USAGE:
 *   Interactive: bun run server/scripts/drizzle/generate.ts
 *   With parameter: bun run server/scripts/drizzle/generate.ts --name "add_users_table"
 *   Short form: bun run server/scripts/drizzle/generate.ts -n "add_users_table"
 */

import { input } from "@inquirer/prompts";
import chalk from "chalk";
import { spawnSync } from "child_process";
import { program } from "commander";
import ora from "ora";

function toSnakeCase(str: string): string {
	return str
		.trim()
		.toLowerCase()
		.replace(/[\s\-/|\[\].,;:@#$%&*+=\\]+/g, "_")
		.replace(/[^a-z0-9_]/g, "")
		.replace(/_+/g, "_")
		.replace(/^_+|_+$/g, "");
}

// CLI Setup
program
	.name("migrate")
	.description("Generate a new Drizzle migration with a custom name")
	.version("1.0.0")
	.option(
		"-n, --name <migration-name>",
		"Migration name (optional, will prompt if not provided)",
	);

program.action(async (options) => {
	try {
		let migrationName = options.name;

		// If no name provided via CLI, prompt for it
		if (!migrationName) {
			migrationName = await input({
				message: "Enter the migration name:",
				validate: (value) => {
					if (!value || value.trim().length === 0) {
						return "Migration name cannot be empty";
					}
					if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
						return "Migration name can only contain letters, numbers, hyphens, and underscores";
					}
					return true;
				},
			});
		} else {
			// Validate the provided name
			if (!/^[a-zA-Z0-9_-]+$/.test(migrationName)) {
				throw new Error(
					"Migration name can only contain letters, numbers, hyphens, and underscores",
				);
			}
		}

		migrationName = toSnakeCase(migrationName);

		// Execute drizzle-kit generate
		const spinner = ora(`Generating migration: ${chalk.cyan(migrationName)}`).start();

		try {
			// Execute command and capture stdout/stderr directly
			const result = spawnSync("bun", [
				"run",
				"drizzle-kit",
				"generate",
				"--name",
				migrationName,
			]);

			const stdout = result.stdout?.toString() || "";
			const stderr = result.stderr?.toString() || "";
			const output = stdout + stderr;

			// Check if command failed
			if (result.status !== 0) {
				throw new Error(output);
			}

			if (output.toLowerCase().includes("error")) {
				throw new Error(output.split("\n").at(-2));
			}

			// Check if there were no schema changes
			if (output.toLowerCase().includes("no schema changes")) {
				spinner.info(chalk.yellow("No schema changes detected"));
				console.log(
					chalk.blue(
						"\n💡 No migration created - your schema is already up to date!",
					),
				);
				process.exit(0);
			}

			spinner.succeed(
				`Migration ${chalk.green(migrationName)} successfully generated!`,
			);

			console.log(chalk.green("\n🎉 Migration created successfully!"));
			console.log(
				chalk.blue(
					`\n💡 Next steps:\n   1. Review the generated migration file\n   2. Run ${chalk.cyan("bun run db:migrate")} to apply the migration`,
				),
			);
		} catch (error) {
			spinner.fail("Failed to generate migration");
			throw error;
		}
	} catch (error) {
		console.error(
			chalk.red(`\n❌  ${error instanceof Error ? error.message : String(error)}`),
		);
		process.exit(1);
	}
});

// Parse command line arguments
program.parse();
