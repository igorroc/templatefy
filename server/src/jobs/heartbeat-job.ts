import cron from "@elysiajs/cron";
import Elysia from "elysia";
import pc from "picocolors";

export const HeartbeatJob = new Elysia({
	name: "heartbeat-job",
}).use(
	cron({
		name: "heartbeat",
		pattern: "*/10 * * * * *",
		run() {
			console.log(
				` ❤  ${pc.bold("Heartbeat")} ${pc.gray("on")} ${pc.bold((performance.now() / 1000).toFixed(0))} s`,
			);
		},
	}),
);
