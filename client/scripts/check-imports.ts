#!/usr/bin/env bun
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const ALLOWED_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx"];
const FORBIDDEN_IMPORT_REGEX = /import.*from\s*["']@(shared|server)\/[^"']*/g;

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

function checkFile(filePath: string) {
	const content = readFileSync(filePath, "utf8");
	const lines = content.split("\n");
	const errors: Array<{ file: string; line: number; content: string }> = [];

	lines.forEach((line, index) => {
		if (FORBIDDEN_IMPORT_REGEX.test(line)) {
			errors.push({
				file: filePath,
				line: index + 1,
				content: line.trim(),
			});
		}
	});

	return errors;
}

function main() {
	const srcDir = join(process.cwd(), "src");
	const files = getAllFiles(srcDir);
	let hasErrors = false;

	for (const file of files) {
		const errors = checkFile(file);
		if (errors.length > 0) {
			hasErrors = true;
			console.error(`\n❌ Direct @shared/@server imports found in ${file}:`);
			for (const error of errors) {
				console.error(`  Line ${error.line}: ${error.content}`);
			}
		}
	}

	if (hasErrors) {
		console.error(
			"\n🚫 Use workspace packages imports instead: @payconductor/shared or @payconductor/server",
		);
		process.exit(1);
	} else {
		console.log("✅ No forbidden imports found");
	}
}

main();
