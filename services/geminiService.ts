import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeBusinessData = async (
  contextData: string, 
  userPrompt: string
): Promise<string> => {
  try {
    const model = 'gemini-3-flash-preview';
    
    const prompt = `
      Sen profesyonel bir ERP ve İş Zekası asistanısın. 
      Kullanıcının verilerini analiz edip Türkçe yanıtlar vermelisin.
      
      Mevcut Veri Durumu (JSON):
      ${contextData}

      Kullanıcı Sorusu:
      ${userPrompt}

      Yanıtın kısa, net ve profesyonel olsun. Markdown formatı kullanabilirsin.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Üzgünüm, şu an analiz yapamıyorum.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Yapay zeka servisine bağlanırken bir hata oluştu.";
  }
};

export const generateInvoiceNote = async (customerName: string, items: string, total: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Bir e-arşiv faturası için ${customerName} isimli müşteriye gönderilecek nazik, kurumsal bir e-posta metni hazırla. 
      Alınan ürünler: ${items}. 
      Toplam Tutar: ${total} TL. 
      Metin Türkçe olsun, kısa ve öz tut.`
    });
    return response.text || "";
  } catch (error) {
    return "Not oluşturulamadı.";
  }
}
