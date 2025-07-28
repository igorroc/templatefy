import { t } from "elysia";

export const fileModel = t.Object({
	file: t.File({
		type: [
			"image/png",
			"image/jpeg",
			"image/gif",
			"image/webp",
			"application/pdf",
		],
		maxSize: 5 * 1024 * 1024,
	}),
});
