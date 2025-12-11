import { GoogleGenAI, Type, Schema } from "@google/genai";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const parseReceiptImage = async (base64Image: string) => {
  try {
    const schema: Schema = {
      type: Type.OBJECT,
      properties: {
        merchant: { type: Type.STRING, description: "The name of the merchant or vendor" },
        amount: { type: Type.NUMBER, description: "The total amount of the transaction" },
        date: { type: Type.STRING, description: "The date of the transaction in YYYY-MM-DD format" },
        category: { 
          type: Type.STRING, 
          description: "The category of the expense (e.g., Food, Transport, Utilities, Entertainment, Shopping)",
          enum: ["Food & Dining", "Transport", "Utilities", "Entertainment", "Shopping", "Other"]
        },
        description: { type: Type.STRING, description: "A brief description of the items purchased" }
      },
      required: ["merchant", "amount", "category"]
    };

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image
            }
          },
          {
            text: "Analyze this receipt image and extract the following details: Merchant Name, Total Amount, Date, and a suitable Category. Return the data in JSON format."
          }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });

    return response.text ? JSON.parse(response.text) : null;
  } catch (error) {
    console.error("Error parsing receipt with Gemini:", error);
    throw error;
  }
};
