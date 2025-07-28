import { fileModel } from "@server/models/file-model.ts";
import { StorageService } from "@server/services/storage/service.ts";
import Elysia from "elysia";

export const fileRoute = new Elysia({ prefix: "/file" })
	.decorate("storageService", new StorageService())
	.post(
		"/",
		async ({ body, storageService }) =>
			storageService.uploadFile(body.file, "FILE"),
		{
			type: "multipart/form-data",
			body: fileModel,
		},
	);
