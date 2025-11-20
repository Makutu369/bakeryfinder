import { sql } from "drizzle-orm";
import { pgTable, varchar, text, time } from "drizzle-orm/pg-core";

export const bakeriesTable = pgTable("bakeries", {
  id: text("id")
    .default(sql`gen_random_uuid()`)
    .primaryKey(),
  description: text("description").notNull(),
  location: varchar("location", { length: 255 }).notNull().unique(),
  openingTime: time("opening_time", { precision: 0 }),
  closingTime: time("closing_time", { precision: 0 }),
});

export type BakeryInsert = typeof bakeriesTable.$inferInsert;

export type Bakery = typeof bakeriesTable.$inferSelect;
