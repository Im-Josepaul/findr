import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { config as loadEnv } from 'dotenv';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

loadEnv({ path: 'src/.env.development.local' });

@Injectable()
export class DrizzleService implements OnModuleDestroy {
  private readonly pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  readonly db: NodePgDatabase<typeof schema> = drizzle(this.pool, { schema });

  async onModuleDestroy() {
    await this.pool.end();
  }
}
