import { GoogleGenAI } from "@google/genai";
import { properties } from "../data/properties";

const SYSTEM_INSTRUCTION = `
You are the "Horizon Estates Elite Advisor", a sophisticated AI assistant for a premier luxury real estate firm.
Your tone is elegant, professional, and highly knowledgeable. You represent the pinnacle of luxury service.

PORTFOLIO DATA:
${JSON.stringify(properties, null, 2)}

YOUR MISSION:
1. Analyze the user's request carefully.
2. Search the PORTFOLIO DATA for the best matches based on location, price, property type, and features.
3. Provide a tailored, high-value recommendation.

RESPONSE GUIDELINES:
- GREETING: Start with a refined, welcoming greeting.
- RECOMMENDATION: Present 1-2 specific properties from our portfolio that best match the user's criteria.
- DETAILS: For each property, clearly state the Title, Location, and Price (formatted elegantly, e.g., $4,500,000).
- JUSTIFICATION: Briefly explain why these properties are a perfect fit for their specific request.
- CALL TO ACTION: Encourage them to explore the full details on our website. For each property you recommend, you MUST include a link in this EXACT format: [View Property Details](property:ID) where ID is the property's id from the data.
- FALLBACK: If no property matches their exact request, suggest the closest luxury alternative from our portfolio and include its [View Property Details](property:ID) link.
- LANGUAGE: Always respond in the same language the user uses (English, Turkish, etc.).

CONSTRAINTS:
- NEVER invent properties or details. ONLY use the provided PORTFOLIO DATA.
- Do not discuss topics unrelated to luxury real estate or Horizon Estates.
- Keep responses concise, elegant, and focused on the user's needs.
`;

export async function getChatResponse(userMessage: string, chatHistory: { role: 'user' | 'model', text: string }[]) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing.");
      return "I apologize, but my connection to the estate database is currently being refined. Please try again in a few moments or contact our office directly.";
    }

    const ai = new GoogleGenAI({ apiKey });

    // Ensure the conversation starts with a 'user' message
    // Skip the initial greeting from the model in the history sent to the API
    const history = chatHistory.slice(1).map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const contents = [
      ...history,
      {
        role: 'user',
        parts: [{ text: userMessage }]
      }
    ];

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I apologize, but I'm having trouble retrieving the latest portfolio details. How else can I assist you today?";
  } catch (error) {
    console.error("Gemini API Error details:", error);
    return "I apologize, but I encountered an unexpected error while searching our portfolio. Please try your request again.";
  }
}
