import { db } from "../src/db/connection";

async function createTables() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      date DATE,
      merchant TEXT,
      category TEXT,
      amount NUMERIC
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS funds (
      fund_id TEXT PRIMARY KEY,
      fund_name TEXT
    );
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS holdings (
      holding_id TEXT PRIMARY KEY,
      fund_id TEXT,
      units NUMERIC
    );
  `);

  console.log("Tables created successfully");

  await db.end();
}

createTables().catch(console.error);