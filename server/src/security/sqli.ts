import { Elysia } from "elysia";
import type { LifeCycleType } from "elysia/types";

const sqli = (str: string): string => {
	if (!str || typeof str !== "string") return str;

	const SQL_INJECTION_PATTERNS = [
		// Caracteres perigosos
		/("|\\|'|(\\')|(;))/gi,

		// Valores hexadecimais
		/(0x[0-9a-f]+)/gi,

		// Comentários SQL
		/(--|\*\/|\*|#)/g,

		// Wildcards SQL
		/(%|_)/g,

		// Operadores de concatenação do PostgreSQL
		/(\|\||::)/g,

		// Operadores lógicos
		/(\bor\b|\band\b|\bnot\b)/gi,

		// Comandos SQL básicos e específicos do PostgreSQL
		/(\b(union|select|insert|update|delete|drop|create|alter|truncate|grant|revoke)\b)/gi,

		// Comandos de sistema específicos do PostgreSQL
		/(\b(copy|vacuum|analyze|cluster|reindex|explain|prepare|execute|deallocate)\b)/gi,

		// Funções específicas do PostgreSQL
		/(\b(pg_|current_user|current_database|version|pg_sleep|pg_read_file|pg_ls_dir)\b)/gi,

		// Funções de conversão específicas do PostgreSQL
		/(\b(cast\s*\(|convert\s*\(|chr\s*\(|ascii\s*\())/gi,

		// Funções de informações do sistema PostgreSQL
		/(\b(information_schema|pg_catalog|pg_tables|pg_views|pg_indexes)\b)/gi,
	];

	let sanitized = str;

	for (const pattern of SQL_INJECTION_PATTERNS) {
		sanitized = sanitized.replace(pattern, "");
	}

	sanitized = sanitized.replace(/\s+/g, " ").trim();

	return sanitized;
};

export const SQLI = (as?: LifeCycleType) =>
	new Elysia().derive({ as: as || "global" }, ({ body, query, params }) => {
		const sanitizeObject = (obj: any): any => {
			if (Array.isArray(obj)) {
				return obj.map((item) => sanitizeObject(item));
			}

			if (typeof obj === "object" && obj !== null) {
				const sanitized: any = {};
				for (const [key, value] of Object.entries(obj)) {
					sanitized[key] = sanitizeObject(value);
				}
				return sanitized;
			}

			if (typeof obj === "string") {
				return sqli(obj);
			}

			return obj;
		};

		const result: any = {};

		if (body && typeof body === "object") {
			result.body = sanitizeObject(body);
		}

		if (query && typeof query === "object") {
			result.query = sanitizeObject(query);
		}

		if (params && typeof params === "object") {
			result.params = sanitizeObject(params);
		}

		return result;
	});
