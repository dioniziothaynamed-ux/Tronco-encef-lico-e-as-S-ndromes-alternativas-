
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getDiagnosticReasoning = async (caseDescription: string) => {
  if (!API_KEY) throw new Error("API Key não configurada.");

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Você é um neurologista acadêmico sênior. Analise o seguinte caso clínico focado em síndromes alternas do tronco encefálico. 
    Estruture sua resposta em: 
    1. Localização Neuroanatômica (Nível do tronco e lateralidade)
    2. Território Vascular Provável
    3. Síndrome Epônima (se houver)
    4. Justificativa baseada nos pares cranianos e tratos longos.
    
    Caso: ${caseDescription}`,
    config: {
      temperature: 0.7,
      topP: 0.95,
      maxOutputTokens: 1000,
    }
  });

  return response.text;
};
