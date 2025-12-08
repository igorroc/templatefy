#!/usr/bin/env bun

/**
 * Drizzle Migration Fix - Server
 *
 * DESCRIPTION:
 *   CLI tool to resolve Drizzle migration conflicts during git merges.
 *   Restores migrations to the state of the current branch and removes conflicting files.
 *
 * FEATURES:
 *   ✅ Detects active git merge status
 *   ✅ Resolves migration file conflicts automatically
 *   ✅ Removes migrations that don't match the incoming branch
 *   ✅ Cleans up orphaned snapshot files
 *
 * USAGE:
 *   bun run server/scripts/drizzle/fix.ts
 *
 * NOTE:
 *   This script should only be run during an active git merge.
 *   It uses `git checkout --theirs` to keep the incoming branch's migrations.
 */

import chalk from "chalk";
import { execSync } from "child_process";
import { program } from "commander";
import fs from "fs";
import ora from "ora";
import path from "path";
import config from "../../drizzle.config";

// CLI Setup
program
	.name("fix")
	.description("Resolve Drizzle migration conflicts during git merge")
	.version("1.0.0");

program.action(async () => {
	try {
		// Check if we're in an active merge
		const gitRoot = execSync("git rev-parse --show-toplevel").toString().trim();

		if (!fs.existsSync(path.join(gitRoot, ".git", "MERGE_HEAD"))) {
			console.log(chalk.yellow("⚠️  No active git merge detected"));
			console.log(chalk.blue("This script should only be run during a git merge"));
			process.exit(0);
		}

		// Validate drizzle config
		if (!config.out || !fs.existsSync(config.out)) {
			console.error(
				chalk.red(`\n❌ Error: Directory ${config.out} does not exist`),
			);
			console.error(chalk.yellow("Maybe your drizzle.config.ts can't be found."));
			process.exit(1);
		}

		// Read migration files and journal
		const spinner = ora("Resolving migration conflicts...").start();

		try {
			// Checkout migrations from incoming branch
			execSync(`git checkout --theirs ${path.join(config.out)}`);
			execSync(`git add ${path.join(config.out)}`);

			// Read the journal to identify which migrations to keep
			const journalPath = path.join(config.out, "meta", "_journal.json");
			const journal = JSON.parse(fs.readFileSync(journalPath, "utf8")) as {
				entries: { idx: number; tag: string }[];
			};

			const sortedIdxs = journal.entries.sort(
				({ idx }, { idx: idx2 }) => idx - idx2,
			);
			const highestIdx = sortedIdxs[sortedIdxs.length - 1]?.idx;

			if (highestIdx === undefined) {
				spinner.fail("Malformed _journal.json");
				process.exit(1);
			}

			// Find unused migrations and snapshots
			const files = fs.readdirSync(config.out).sort();
			const snapshotFiles = fs.readdirSync(path.join(config.out, "meta")).sort();

			const unusedMigrations = files.filter((filename) => {
				if (!filename.endsWith(".sql")) return false;
				const [idx] = filename.split("_");
				return !idx || parseInt(idx) > highestIdx;
			});

			const unusedSnapshots = snapshotFiles.filter((filename) => {
				if (filename === "_journal.json") return false;
				const [idx] = filename.split("_");
				return !idx || parseInt(idx) > highestIdx;
			});

			// Delete unused files
			for (const unusedMigration of unusedMigrations) {
				fs.unlinkSync(path.join(config.out, unusedMigration));
				spinner.text = `Deleting unused migration: ${chalk.cyan(unusedMigration)}`;
			}

			for (const unusedSnapshot of unusedSnapshots) {
				fs.unlinkSync(path.join(config.out, "meta", unusedSnapshot));
				spinner.text = `Deleting unused snapshot: ${chalk.cyan(unusedSnapshot)}`;
			}

			spinner.succeed(
				`Migration conflicts resolved (highest idx: ${chalk.green(highestIdx)})`,
			);

			console.log(chalk.green("\n🎉 Merge conflict resolution complete!"));
			console.log(
				chalk.blue(
					`\n💡 Next steps:\n   1. Review the resolved migration files\n   2. Commit the changes to complete the merge`,
				),
			);
		} catch (error) {
			spinner.fail("Failed to resolve migration conflicts");
			throw error;
		}
	} catch (error) {
		console.error(
			chalk.red(
				`\n❌ Error: ${error instanceof Error ? error.message : String(error)}`,
			),
		);
		process.exit(1);
	}
});

// Parse command line arguments
program.parse();
