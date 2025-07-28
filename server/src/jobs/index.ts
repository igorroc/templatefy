import { Elysia } from "elysia";
import { HeartbeatJob } from "./heartbeat-job.ts";

export const Jobs = new Elysia({
	name: "jobs",
}).use(HeartbeatJob);
