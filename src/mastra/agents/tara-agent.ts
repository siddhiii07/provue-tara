import "dotenv/config";

import { Agent } from "@mastra/core/agent";
import { google } from "@ai-sdk/google";
import { getSpendingByCategory } from "../tools/getSpendingByCategory";

export const taraAgent = new Agent({
  id: "tara-agent",
  name: "Tara Agent",

  instructions: `
You are a financial assistant.
Always use tools for numeric answers.
Never guess.
`,

  model: google("gemini-1.0-pro"),

  tools: {
    getSpendingByCategory,
  },
});