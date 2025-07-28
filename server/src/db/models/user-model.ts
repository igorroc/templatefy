import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-typebox";

import { users } from "@server/db/schemas/auth-schema";

export type TUserSelect = InferSelectModel<typeof users>;
export type TUserInsert = InferInsertModel<typeof users>;

export const UserInsertSchema = createInsertSchema(users);
export const UserSelectSchema = createSelectSchema(users);
