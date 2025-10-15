import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might provide a more user-friendly error or fallback.
  // For this context, throwing an error is sufficient to indicate a misconfiguration.
  console.error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const getPromptForStyle = (style: string, emotion: string): string => {
  const emotionInstruction = (emotion && emotion !== 'Match Original')
    ? `The new character's facial expression must be clearly and recognizably ${emotion.toLowerCase()}.`
    : "Retain the original person's expression as closely as possible.";

  const basePrompt = `Transform this person into a character from a 1980s supernatural TV show. 
  Embrace the retro aesthetic, including fashion and hairstyle. 
  The image should have a cinematic, slightly grainy film quality. 
  Use dramatic, moody lighting with neon highlights, similar to the show's visual style. 
  Ensure the final image looks like a promotional still for the series.
  Important: Retain the original person's facial features and structure, integrating them seamlessly into the new character style. ${emotionInstruction} Remove any existing text, watermarks, or logos from the source image. The output should be a clean image of the transformed character without any of the original text overlay.`;

  switch (style) {
    case 'Eleven':
      return `Create a character in the style of a powerful telekinetic teenager from the 80s. Focus on an iconic look, which could include a shaved head or a trickle of blood from the nose, 80s mall fashion, or a powerful, determined expression. ${basePrompt}`;
    case 'Mike Wheeler':
      return `Create a character in the style of a determined and loyal leader of a group of kids in the 80s. They could be holding a walkie-talkie, or have a thoughtful, focused expression. The style should be classic 80s kid: striped polo shirts, corduroy jackets, or a D&D club shirt. ${basePrompt}`;
    case 'Will Byers':
      return `Create a character in the style of a sensitive and artistic 80s kid. Capture this nature, perhaps with a sketchbook. You can feature an iconic bowl haircut from the early 80s. The mood should be slightly melancholic or haunted, hinting at a connection to a dark, alternate dimension. ${basePrompt}`;
    case 'Dustin':
      return `Create a character in the style of a friendly, nerdy 80s kid. Emphasize curly hair, a baseball cap (like a 'thinking cap'), and a friendly expression. The fashion should be a 1980s graphic tee or jacket. ${basePrompt}`;
    case 'Steve Harrington':
      return `Create a character in the style of an 80s high school heartthrob with iconic, perfectly coiffed hair. They could be wearing a sailor-themed ice cream parlor uniform, a member's only jacket, or wielding a signature nail-studded baseball bat. ${basePrompt}`;
    case 'Nancy Wheeler':
      return `Create a character in the style of a preppy, intelligent high school student turned determined investigator from the 80s. The style could be classic 80s sweaters or a more practical, darker outfit for monster hunting. ${basePrompt}`;
    case 'Jonathan Byers':
      return `Create a character in the style of a quiet, artistic 80s outsider with a camera often in hand. Fashion should be layered 80s style, like flannels over band t-shirts, reflecting an independent status. ${basePrompt}`;
    case 'Robin Buckley':
      return `Create a character in the style of a witty and brilliant 80s teenager, perhaps working at a video store or ice cream parlor. The look could be a quirky uniform or alternative 80s fashion. ${basePrompt}`;
    case 'Max Mayfield':
      return `Create a character in the style of a cool, 80s skater kid from California. Key elements could include a skateboard, a Walkman with headphones, and layered, colorful 80s casual wear. ${basePrompt}`;
    case 'Lucas Sinclair':
      return `Create a character in the style of a pragmatic and loyal 80s kid. They might be wearing a signature bandana, camouflage gear, or a high school basketball jersey. A slingshot would be a classic accessory. ${basePrompt}`;
    case 'Billy Hargrove':
      return `Create a character in the style of a rebellious and menacing 80s teenager. Emphasize a signature 80s mullet, a single earring, and a tough-guy look with a denim or leather jacket. The attitude should be intense and slightly dangerous. ${basePrompt}`;
    case 'Eddie Munson':
      return `Create a character in the style of a beloved 80s metalhead and D&D enthusiast. The look must include long, wild hair, a D&D club t-shirt, and a leather jacket or a denim vest covered in band patches. They could be striking a rock-and-roll pose or holding a guitar. ${basePrompt}`;
    case 'Jim Hopper':
      return `Create a character in the style of a gruff but caring 80s small-town police chief. They could be in a police uniform, enjoying a coffee and contemplation moment. The character should project a sense of world-weary protection. ${basePrompt}`;
    case 'Surprise Me':
    default:
      return basePrompt;
  }
};


export const transformImage = async (base64ImageData: string, mimeType: string, style: string, emotion: string): Promise<{imageUrl: string, text: string | null}> => {
  try {
    const prompt = getPromptForStyle(style, emotion);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: [{
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      }],
      config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    let generatedImage: string | null = null;
    let generatedText: string | null = null;
    
    const candidate = response.candidates?.[0];

    // The response can be blocked (e.g., for safety reasons), in which case `content` will be undefined.
    // This check prevents a crash in such scenarios.
    if (candidate && candidate.content) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          generatedImage = `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        } else if (part.text) {
          generatedText = part.text;
        }
      }
    }

    if (!generatedImage) {
      throw new Error("The AI did not return an image. It might be a safety block or an issue with the prompt. Please try a different image.");
    }
    
    return { imageUrl: generatedImage, text: generatedText };

  } catch (error) {
    console.error("Error transforming image with Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to transform image: ${error.message}`);
    }
    throw new Error("An unknown error occurred during image transformation.");
  }
};