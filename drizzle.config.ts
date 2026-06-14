import { defineConfig } from 'drizzle-kit';
import { config } from 'dotenv';

config({path: '.env.development.local'});
const databaseUrl = process.env.DATABASE_URL;
if(!databaseUrl) {
  throw new Error('Database Credentials not found.');
}
console.log('Database url: ', databaseUrl);

export default defineConfig({
  schema: 'src/db/schema/**/*.ts',
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: databaseUrl,
  },
});
