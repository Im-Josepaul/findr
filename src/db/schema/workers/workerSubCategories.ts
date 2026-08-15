import {
  index,
  pgTable,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';
import { subCategories } from '../pre-set/subCategories';
import { workers } from './workers';

export const workerSubCategories = pgTable(
  'worker_sub_categories',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    workerId: uuid('worker_id')
      .notNull()
      .references(() => workers.id, { onDelete: 'cascade' }),
    subCategoryId: uuid('sub_category_id')
      .notNull()
      .references(() => subCategories.id, { onDelete: 'cascade' }),
    createdAt: timestamp('created_at', { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex('worker_sub_categories_worker_sub_category_unique').on(
      table.workerId,
      table.subCategoryId,
    ),
    index('worker_sub_categories_worker_id_idx').on(table.workerId),
    index('worker_sub_categories_sub_category_id_idx').on(table.subCategoryId),
  ],
);

export type WorkerSubCategory = typeof workerSubCategories.$inferSelect;
export type NewWorkerSubCategory = typeof workerSubCategories.$inferInsert;
