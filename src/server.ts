import express from "express";
import { mastra } from "./mastra";

const app = express();
app.use(express.json());

app.post("/ask", async (req, res) => {
  try {
    const question = req.body?.question;

    if (!question) {
      return res.status(400).json({ error: "question is required" });
    }

    // ✅ FIXED (NO await here)
    const agent = mastra.getAgent("taraAgent");

    const result = await agent.generate(question);

    res.json({
      answer: result.text,
    });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});