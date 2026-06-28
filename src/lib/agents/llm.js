import { ChatGroq } from "@langchain/groq";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

export function getGroqModel() {
  if (!GROQ_API_KEY || GROQ_API_KEY === 'your_groq_api_key' || GROQ_API_KEY.trim() === '') {
    return null;
  }
  try {
    const cleanKey = GROQ_API_KEY.replace(/^["']|["']$/g, '');
    return new ChatGroq({
      apiKey: cleanKey,
      groqApiKey: cleanKey,
      model: "llama-3.3-70b-versatile",
      modelName: "llama-3.3-70b-versatile",
      temperature: 0.2
    });
  } catch (error) {
    console.error("[LLM] Error initializing Groq model:", error);
    return null;
  }
}

export function getGeminiModel() {
  if (!GOOGLE_API_KEY || GOOGLE_API_KEY === 'your_google_gemini_api_key' || GOOGLE_API_KEY.trim() === '') {
    return null;
  }
  try {
    const cleanKey = GOOGLE_API_KEY.replace(/^["']|["']$/g, '');
    return new ChatGoogleGenerativeAI({
      apiKey: cleanKey,
      googleApiKey: cleanKey,
      model: "gemini-1.5-flash-latest",
      modelName: "gemini-1.5-flash-latest",
      temperature: 0.1
    });
  } catch (error) {
    console.error("[LLM] Error initializing Gemini model:", error);
    return null;
  }
}

// Unified LLM executor with automatic JSON parsing and mock fallback
export async function runAgentLlm({
  modelGetter,
  systemPrompt,
  userPrompt,
  fallbackGenerator,
  agentName
}) {
  const model = modelGetter();
  if (model) {
    try {
      const response = await model.invoke([
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ]);

      const text = typeof response.content === 'string' ? response.content : JSON.stringify(response.content);
      const start = text.indexOf('{');
      const end = text.lastIndexOf('}');
      
      if (start !== -1 && end !== -1) {
        return JSON.parse(text.slice(start, end + 1));
      }
    } catch (error) {
      console.error(`[${agentName}] LLM call failed or failed to parse:`, error);
    }
  }
  
  console.log(`[${agentName}] Executing mock fallback.`);
  return fallbackGenerator();
}
