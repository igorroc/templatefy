import { env } from "@server/env";
import { createClient } from "redis";

export const cache = createClient({
	url: env.CACHE_URL,
});
