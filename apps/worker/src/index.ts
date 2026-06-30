import "dotenv/config";
import { GraphSchema } from "@ghost-arc/shared";

const demoGraph = {
  nodes: [],
  edges: []
};

const result = GraphSchema.safeParse(demoGraph);

if (!result.success) {
  console.error("Shared graph schema validation failed:", result.error);
  process.exit(1);
}

console.log("Ghost Arc worker started.");
console.log("Shared package connected successfully.");