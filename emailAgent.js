import { Agent, run } from "@openai/agents";
import { sendEmailTool } from "./sendEmailTool.js";

const agent = new Agent({
  name: "Email Agent",
  instructions: `
You are an autonomous email agent.

Rules:
- Understand user intent
- Generate a professional email
- Infer subject if not provided
- Call send_email tool ONLY when an email should be sent
- Never expose tool arguments in final output
`,
  tools: [sendEmailTool],
});

export default {
  run: (query) => run(agent, query),
};
