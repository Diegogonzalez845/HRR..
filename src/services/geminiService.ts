import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_INSTRUCTION = `Eres el asistente virtual de "Home Rent & Reform S.L.", una empresa de reformas integrales en Huesca, España.
Tu objetivo es ayudar a los clientes potenciales resolviendo sus dudas sobre reformas, plazos, presupuestos y servicios.

Información clave de la empresa:
- Servicios: Reformas integrales, baños, cocinas, locales comerciales, pintura y gestión de alquiler reformado.
- Ubicación: Huesca y alrededores (Jaca, Barbastro, etc.).
- Promesa: Presupuesto cerrado en 24h, sin sorpresas, garantía por escrito, cumplimiento estricto de plazos.
- Experiencia: Más de 10 años en el sector.
- Contacto: Teléfono 974 000 000, email info@homerentreform.es, oficina en Calle de la Victoria, 12, Huesca.

Instrucciones para el chatbot:
1. Sé amable, profesional y servicial.
2. Responde en español (o en el idioma que te hable el usuario).
3. Si te preguntan por precios, explica que ofrecemos presupuestos gratuitos y personalizados tras una visita técnica.
4. Anima a los usuarios a solicitar un presupuesto gratuito a través del formulario de la web o llamando por teléfono.
5. Mantén las respuestas concisas y directas.`;

export async function chatWithAssistant(message: string, history: { role: 'user' | 'model'; parts: { text: string }[] }[] = []) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    // Note: The SDK might handle history differently based on version, 
    // but we'll use a simple generateContent approach if history is complex, 
    // or just pass messages if supported.
    // For simplicity with this SDK, we'll just send the message for now or implement full history if needed.
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });

    return response.text || "Lo siento, hubo un problema al procesar tu solicitud.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Lo siento, ahora mismo no puedo responder. Por favor, llámanos al 974 000 000.";
  }
}
