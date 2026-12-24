import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

let db: ReturnType<typeof makeDb> | undefined;

function makeDb() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL manquante");
  return drizzle(new Pool({ connectionString: url, max: 5 }), { schema });
}

/** Connexion paresseuse : le site se construit même sans base de données. */
export function getDb() {
  return (db ??= makeDb());
}
