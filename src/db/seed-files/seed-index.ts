// src/db/seed.ts
import { DrizzleService } from '@db/drizzle.service';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '@db/schema/index';
import { config } from 'dotenv';
import { seedCategories, seedSubCategories } from './index';

export type dbInstance = NodePgDatabase<typeof schema>;
config({ path: '.env.development.local' });

async function main() {
  const drizzleService = new DrizzleService();
  const { db } = drizzleService;

  try {
    await seedCategories(db);
    await seedSubCategories(db);
    console.log('Seeding completed successfully.');
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exitCode = 1;
  } finally {
    await drizzleService.onModuleDestroy();
  }
}

main().catch(console.error);
