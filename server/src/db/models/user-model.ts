import { users } from "@server/db/schemas/auth-schema";
import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-typebox";

export type TUserSelect = InferSelectModel<typeof users>;
export type TUserInsert = InferInsertModel<typeof users>;

export const UserInsertSchema = createInsertSchema(users);
export const UserSelectSchema = createSelectSchema(users);
