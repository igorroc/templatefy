#!/usr/bin/env bun

/**
 * Import Fixer - Shared
 *
 * DESCRIPTION:
 *   CLI tool to automatically fix relative imports to use @shared/* alias.
 *   Converts all ./... and ../... imports to @shared/* format.
 *
 * FEATURES:
 *   ✅ Automatically converts relative to alias imports
 *   ✅ Preserves import statements and named imports
 *   ✅ Updates files in place
 *   ✅ Shows detailed fix report
 *
 * USAGE:
 *   bun run shared/scripts/imports/fix.ts
 */

import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import chalk from "chalk";
import { program } from "commander";
import ora from "ora";

const ALLOWED_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx"];
const RELATIVE_IMPORT_REGEX = /import\s+(.*?)\s+from\s+['"](\.\.?\/[^'"]*)['"]/g;

interface ImportFix {
	file: string;
	line: number;
	original: string;
	fixed: string;
}

function getAllFiles(dir: string, files: string[] = []): string[] {
	const items = readdirSync(dir);

	for (const item of items) {
		const fullPath = join(dir, item);
		const stat = statSync(fullPath);

		if (stat.isDirectory()) {
			getAllFiles(fullPath, files);
		} else if (ALLOWED_EXTENSIONS.includes(extname(item))) {
			files.push(fullPath);
		}
	}

	return files;
}

function convertRelativeToAlias(filePath: string, relativePath: string): string {
	const srcDir = join(process.cwd(), "src");
	const fileDir = dirname(filePath);
	const absolutePath = join(fileDir, relativePath);
	const pathFromSrc = relative(srcDir, absolutePath);

	return `@shared/${pathFromSrc.replace(/\\/g, "/")}`;
}

function fixFile(filePath: string): ImportFix[] {
	const content = readFileSync(filePath, "utf8");
	const lines = content.split("\n");
	const fixes: ImportFix[] = [];
	let hasChanges = false;

	const newLines = lines.map((line, index) => {
		let newLine = line;
		const matches = Array.from(line.matchAll(RELATIVE_IMPORT_REGEX));

		if (matches.length > 0) {
			for (const match of matches) {
				const importStatement = match[1];
				const relativePath = match[2];
				const aliasPath = convertRelativeToAlias(filePath, relativePath);

				const original = match[0];
				const fixed = `import ${importStatement} from "${aliasPath}"`;

				newLine = newLine.replace(original, fixed);

				fixes.push({
					file: filePath,
					line: index + 1,
					original: original,
					fixed: fixed,
				});

				hasChanges = true;
			}
		}

		return newLine;
	});

	if (hasChanges) {
		writeFileSync(filePath, newLines.join("\n"));
	}

	return fixes;
}

program
	.name("fix")
	.description("Automatically fix relative imports to use @shared/* alias")
	.version("1.0.0");

program.option("-v, --verbose", "Show verbose output", false).action(async (options) => {
	const spinner = ora("Fixing imports...").start();

	try {
		const srcDir = join(process.cwd(), "src");
		const files = getAllFiles(srcDir);
		const allFixes: ImportFix[] = [];

		for (const file of files) {
			const fixes = fixFile(file);
			allFixes.push(...fixes);
		}

		if (allFixes.length > 0) {
			spinner.succeed(
				chalk.green(
					`Fixed ${allFixes.length} import(s) in ${new Set(allFixes.map((f) => f.file)).size} file(s)`,
				),
			);

			if (options.verbose) {
				for (const fix of allFixes) {
					console.log(chalk.blue(`\n✏️  Fixed import in ${fix.file}:`));
					console.log(chalk.red(`   - ${fix.original}`));
					console.log(chalk.green(`   + ${fix.fixed}`));
				}
			}

			console.log(
				chalk.yellow(
					"\n💡 Don't forget to run your linter/formatter after fixing imports",
				),
			);
		} else {
			spinner.succeed(chalk.green("No imports to fix"));
		}

		if (options.verbose) {
			console.log(chalk.blue(`\n📊 Checked ${files.length} file(s)`));
		}
	} catch (error) {
		spinner.fail("Failed to fix imports");
		console.error(
			chalk.red(
				`\n❌ Error: ${error instanceof Error ? error.message : String(error)}`,
			),
		);
		process.exit(1);
	}
});

program.parse();
