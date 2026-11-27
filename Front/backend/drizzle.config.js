import { defineConfig } from 'drizzle-kit';
import dotenv from 'dotenv';
import { resolve } from 'node:path';

dotenv.config({
  path: resolve(process.cwd(), '../../.env')
});

export default defineConfig({
  schema: './src/db/schemas/*.js',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL
  }
});
