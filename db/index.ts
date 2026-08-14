import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

let initialized: Promise<void> | null = null;

export async function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not configured.");
  const client = neon(url);
  if (!initialized) {
    initialized = client`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY, name TEXT NOT NULL, slug TEXT NOT NULL UNIQUE,
        category TEXT NOT NULL CHECK (category IN ('Jewellery','Beauty','Accessories')),
        description TEXT NOT NULL, price INTEGER NOT NULL CHECK (price > 0),
        compare_at_price INTEGER, image TEXT NOT NULL, tag TEXT NOT NULL DEFAULT 'NEW',
        stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
        published BOOLEAN NOT NULL DEFAULT FALSE, featured BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `.then(() => undefined).catch((error) => { initialized = null; throw error; });
  }
  await initialized;
  return drizzle(client, { schema });
}
