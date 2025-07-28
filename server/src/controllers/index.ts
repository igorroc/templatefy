import { isProduction } from "@server/env.ts";
import { AuthService } from "@server/services/auth/service.ts";
import Elysia from "elysia";
import { ApiInternalController } from "./api/api-internal-controller.ts";
import { ApiV1Controller } from "./api/api-v1-controller.ts";
import { SpaAdminController } from "./spa/spa-admin-controller.ts";
import { SpaClientController } from "./spa/spa-client-controller.ts";

export const Controllers = new Elysia({
	name: "controllers",
})
	.use(AuthService)
	.use(ApiInternalController)
	.use(ApiV1Controller)
	.use(isProduction ? SpaAdminController : new Elysia())
	.use(isProduction ? SpaClientController : new Elysia());
