import { pgTable, timestamp, uniqueIndex, integer, varchar } from 'drizzle-orm/pg-core';

export const tblCategories = pgTable(
  'tbl_categories',
  {
    id: integer('id').generatedAlwaysAsIdentity().primaryKey(),
    name: varchar('name', { length: 120 }).notNull(),
    slug: varchar('slug', { length: 140 }).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [uniqueIndex('tbl_categories_slug_unique').on(table.slug)],
);

export type TblCategory = typeof tblCategories.$inferSelect;
export type NewTblCategory = typeof tblCategories.$inferInsert;
