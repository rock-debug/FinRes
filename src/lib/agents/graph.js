import { StateGraph, START, END } from "@langchain/langgraph";
import { StateAnnotation } from "./state.js";
import { financialAnalystNode } from "./financial-analyst.js";
import { marketAnalystNode } from "./market-analyst.js";
import { qualitativeAnalystNode } from "./qualitative-analyst.js";
import { devilsAdvocateNode } from "./devils-advocate.js";
import { cioSynthesizerNode } from "./cio-synthesizer.js";

// Define the LangGraph workflow structure
const workflow = new StateGraph(StateAnnotation)
  .addNode("financial_analyst", financialAnalystNode)
  .addNode("market_analyst", marketAnalystNode)
  .addNode("qualitative_analyst", qualitativeAnalystNode)
  .addNode("devils_advocate", devilsAdvocateNode)
  .addNode("cio_synthesizer", cioSynthesizerNode);

// Parallel Execution of analysts (Fan-out)
workflow.addEdge(START, "financial_analyst");
workflow.addEdge(START, "market_analyst");
workflow.addEdge(START, "qualitative_analyst");

// Wait for all three analysts to complete before moving to Devil's Advocate (Fan-in)
workflow.addEdge("financial_analyst", "devils_advocate");
workflow.addEdge("market_analyst", "devils_advocate");
workflow.addEdge("qualitative_analyst", "devils_advocate");

// Sequential execution for judgment and synthesis
workflow.addEdge("devils_advocate", "cio_synthesizer");
workflow.addEdge("cio_synthesizer", END);

// Compile the graph
export const graph = workflow.compile();
