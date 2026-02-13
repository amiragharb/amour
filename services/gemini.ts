
import { GoogleGenAI, Modality } from "@google/genai";

// Note: Pour Veo, on recrée l'instance au moment de l'appel pour utiliser la clé sélectionnée
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const generateLoveMessage = async (partnerName: string, traits: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Écris un message d'amour court, poétique et passionné en français pour ${partnerName}. 
                 Mentionne ces qualités: ${traits}. 
                 Le ton doit être romantique et sincère. 
                 N'utilise pas de texte de remplissage, juste le message.`,
      config: {
        temperature: 0.9,
      }
    });
    return response.text || "Tu es le soleil de ma vie.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Mon amour pour toi est infini.";
  }
};

export const generateLovePoem = async (partnerName: string): Promise<string> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Écris un magnifique poème de la Saint-Valentin pour ${partnerName}. 
                 Fais en sorte qu'il rime et qu'il soit très émouvant. 
                 Langue: Français.`,
      config: {
        temperature: 1,
      }
    });
    return response.text || "Dans tes yeux, je vois mon avenir...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "L'amour est un voyage, et je suis ravi de le faire avec toi.";
  }
};

export const generateDateIdeas = async (mood: string, location: string = ""): Promise<{text: string, links: any[]}> => {
  try {
    const ai = getAI();
    const prompt = location 
      ? `Trouve 3 suggestions réelles et spécifiques (restaurants, lieux, activités) à ${location} pour un rendez-vous amoureux avec une ambiance ${mood}. Explique pourquoi c'est romantique.`
      : `Propose 3 idées de rendez-vous amoureux originaux et détaillés. L'ambiance demandée est : ${mood}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.8,
        tools: location ? [{ googleSearch: {} }] : undefined,
      }
    });

    const links = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    return {
      text: response.text || "Un dîner aux chandelles reste un classique.",
      links: links
    };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Que dirais-tu d'une balade nocturne sous les étoiles ?", links: [] };
  }
};

export const textToSpeech = async (text: string): Promise<string | undefined> => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Lis ce message d'amour avec une voix douce et chaleureuse: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Kore' },
          },
        },
      },
    });
    return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  } catch (error) {
    console.error("TTS Error:", error);
    return undefined;
  }
};

export const generateLovePortrait = async (partnerName: string, style: string): Promise<string | undefined> => {
  try {
    const ai = getAI();
    const prompt = `A highly romantic, cinematic, and beautiful digital art piece of a couple in love, representing ${partnerName}. Style: ${style}. Vibrant colors, heart-themed atmosphere, dreamy lighting, Valentine's Day vibes. High resolution, 4k.`;
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1"
        },
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return undefined;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return undefined;
  }
};

export const generateLoveVideo = async (mood: string): Promise<string | undefined> => {
  try {
    const ai = getAI();
    const prompts: Record<string, string> = {
      'magic': 'A cinematic 5-second video of golden magical dust forming a large heart in a starry night sky, dreamy atmosphere, 4k.',
      'ocean': 'A romantic sunset over a calm ocean, the waves gently forming heart shapes as they reach the shore, cinematic lighting, 4k.',
      'garden': 'A beautiful secret garden with glowing pink flowers and butterflies flying in heart patterns, soft focus, romantic mood, 4k.'
    };

    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompts[mood] || prompts['magic'],
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (downloadLink) {
      const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
      const blob = await videoResponse.blob();
      return URL.createObjectURL(blob);
    }
    return undefined;
  } catch (error) {
    console.error("Video Generation Error:", error);
    throw error;
  }
};
