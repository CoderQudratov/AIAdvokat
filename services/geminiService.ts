import { GoogleGenAI, Part } from "@google/genai";
import { Message } from '../types';
import { SYSTEM_PROMPT } from '../constants';

// Initialize Gemini
// NOTE: In a real app, ensure process.env.API_KEY is defined in build tools (Vite/Webpack)
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const sendMessageToGemini = async (
  history: Message[],
  newMessage: string,
  imageData?: string
): Promise<string> => {
  try {
    const modelId = "gemini-2.5-flash"; // Excellent speed/performance for text & document analysis

    // Construct the conversation history for the model
    // We only send recent history to keep context but avoid token limits if conversation is huge
    const recentHistory = history.slice(-10);
    
    // Map previous messages to Gemini format
    // Note: We don't use 'chat.sendMessage' with history because we want stateless control 
    // over the full prompt context including the system instruction every time if needed,
    // but the SDK's chat feature is also fine. Here we manually construct contents for precision.
    
    const contents = recentHistory.map((msg) => {
      const parts: Part[] = [];
      
      if (msg.attachment && msg.attachment.type === 'image') {
        parts.push({
          inlineData: {
            mimeType: 'image/jpeg', // Assuming jpeg for simplicity, works for png too usually
            data: msg.attachment.data
          }
        });
      }
      
      if (msg.content) {
        parts.push({ text: msg.content });
      }

      return {
        role: msg.role,
        parts: parts
      };
    });

    // Add the current new message
    const currentParts: Part[] = [];
    if (imageData) {
      currentParts.push({
        inlineData: {
          mimeType: 'image/jpeg',
          data: imageData
        }
      });
    }
    currentParts.push({ text: newMessage });

    const finalContents = [
      ...contents,
      { role: 'user', parts: currentParts }
    ];

    const response = await ai.models.generateContent({
      model: modelId,
      contents: finalContents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7, // Balanced for creativity vs accuracy
      }
    });

    return response.text || "Uzr, javobni shakllantirishda xatolik yuz berdi.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Uzr, tizimda vaqtinchalik xatolik yuz berdi. Iltimos, keyinroq urinib ko'ring yoki internet aloqasini tekshiring.";
  }
};