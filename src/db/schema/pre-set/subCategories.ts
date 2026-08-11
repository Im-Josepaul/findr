import {
  index,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  integer
} from 'drizzle-orm/pg-core';
import { categories } from './categories';
import { users } from '../users/users';

export const subCategories = pgTable(
  'sub_categories',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    categoryId: integer('category_id').references(() => categories.id, {
      onDelete: 'set null',
    }),
    title: varchar('title', { length: 180 }).notNull(),
    description: text('description'),
    status: varchar('status', { length: 40 }).default('draft').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('sub_categories_category_id_idx').on(table.categoryId),
    index('sub_categories_status_idx').on(table.status),
  ],
);

export type SubCategory = typeof subCategories.$inferSelect;
export type NewSubCategory = typeof subCategories.$inferInsert;
