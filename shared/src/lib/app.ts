import { treaty } from "@elysiajs/eden";
import type { ElysiaApp } from "@templatefy/server";

export const app = treaty<ElysiaApp>(window.location.origin);
