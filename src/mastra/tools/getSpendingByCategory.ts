import { createTool } from "@mastra/core/tools";
import { z } from "zod";
import { db } from "../../db/connection";

export const getSpendingByCategory = createTool({
  id: "getSpendingByCategory",
  description: "Get total spending for a transaction category",

  inputSchema: z.object({
    category: z.string(),
  }),

  execute: async ({ context }) => {
    const result = await db.query(
      `
      SELECT SUM(amount) AS total
      FROM transactions
      WHERE category = $1
      `,
      [context.category]
    );

    return {
      category: context.category,
      total: result.rows[0].total ?? 0,
    };
  },
});