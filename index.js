import "dotenv/config";
import express from "express";
import emailAgent from "./emailAgent.js";

const app = express();
app.use(express.json());

app.post("/api/agent/email", async (req, res) => {
  try {
    const { query, tone } = req.body; 

    if (!query) {
      return res.status(400).json({ error: "query is required" });
    }

    const finalQuery = tone
      ? `${query}. Use a ${tone} tone.`
      : query;
 
    const result = await emailAgent.run(finalQuery);

    res.json({
      success: true,
      result: result.finalOutput,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Agent execution failed" });
  }
});

app.listen(3000, () => {
  console.log("Agent API running on port 3000");
});
