import fs from "fs";
import path from "path";
import { db } from "../src/db/connection";

async function ingestTransactions() {
  const filePath = path.join(process.cwd(), "data", "transactions.json");

  const transactions = JSON.parse(
    fs.readFileSync(filePath, "utf-8")
  );

  for (const tx of transactions) {
    await db.query(
      `
      INSERT INTO transactions
      (id, date, merchant, category, amount)
      VALUES ($1, $2, $3, $4, $5)
      ON CONFLICT (id) DO NOTHING
      `,
      [
        tx.id,
        tx.date,
        tx.merchant,
        tx.category,
        tx.amount,
      ]
    );
  }

  console.log(
    `${transactions.length} transactions imported`
  );

  await db.end();
}

ingestTransactions().catch(console.error);