#!/usr/bin/env bun
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const ALLOWED_EXTENSIONS = [".ts", ".tsx", ".js", ".jsx"];
const RELATIVE_IMPORT_REGEX = /import.*from\s*['"]\.[./]/g;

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
		if (RELATIVE_IMPORT_REGEX.test(line)) {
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
			console.error(`\n❌ Relative imports found in ${file}:`);
			for (const error of errors) {
				console.error(`  Line ${error.line}: ${error.content}`);
			}
		}
	}

	if (hasErrors) {
		console.error("\n🚫 Use @shared/* imports instead of relative imports");
		process.exit(1);
	} else {
		console.log("✅ No relative imports found");
	}
}

main();
