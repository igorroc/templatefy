import {
	adminClient,
	apiKeyClient,
	emailOTPClient,
	oneTimeTokenClient,
	twoFactorClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";

export const auth: ReturnType<typeof createAuthClient> = createAuthClient({
	baseURL: window.location.origin,
	basePath: "/api/auth",
	plugins: [
		adminClient(),
		apiKeyClient(),
		twoFactorClient(),
		emailOTPClient(),
		oneTimeTokenClient(),
	],
});
