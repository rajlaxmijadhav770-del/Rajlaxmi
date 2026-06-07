import { GoogleGenerativeAI } from '@google/generative-ai';
import fallbackQuotes from '../data/fallbackQuotes.js';

const langNames = { en: "English", hi: "Hindi", mr: "Marathi", es: "Spanish", fr: "French" };

const getFallbackQuotes = (inputText) => {
  const inputLower = inputText.toLowerCase();
  let detectedEmotion = 'default';
  
  const keywords = {
    happy: ['happy', 'joy', 'excited', 'glad', 'smile', 'great'],
    sad: ['sad', 'depressed', 'cry', 'down', 'blue', 'tears', 'unhappy'],
    stress: ['stress', 'anxious', 'overwhelmed', 'pressure', 'busy', 'tense'],
    love: ['love', 'affection', 'care', 'heart', 'romance'],
    hope: ['hope', 'optimistic', 'future', 'looking', 'bright'],
    angry: ['angry', 'mad', 'furious', 'rage', 'annoyed'],
    calm: ['calm', 'peace', 'relax', 'quiet', 'chill']
  };

  for (const [emotion, words] of Object.entries(keywords)) {
    if (words.some(w => inputLower.includes(w))) {
      detectedEmotion = emotion;
      break;
    }
  }

  return {
    emotion: detectedEmotion,
    quotes: fallbackQuotes[detectedEmotion]
  };
};

export const generateContentFromGemini = async (inputText, languageCodes) => {
  if (!process.env.GEMINI_API_KEY) {
    console.error('[ERROR] GEMINI_API_KEY is not set in environment variables');
    return getFallbackQuotes(inputText);
  }
  console.log('[GEMINI] API key present, length:', process.env.GEMINI_API_KEY.length);

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const languageNames = languageCodes.map(code => langNames[code] || code).join(", ");
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `You are an emotionally intelligent quote generator.

The user is feeling: "${inputText}"

Your task:
- Detect the emotional theme or intent from the input.
- Generate exactly 5 short, original, meaningful quotes relevant to that emotion.
- Each quote must be 1 to 2 lines only.
- Avoid clichés, repetition, and generic motivational phrases.
- For each quote, provide a translation in these languages: ${languageNames}

Return ONLY a valid JSON object. No explanation. No markdown. No code fences. No extra text before or after.

{
  "emotion": "detected emotion label in English",
  "quotes": [
    {
      "quoteIndex": 1,
      "translations": {
        "en": "English version",
        "hi": "Hindi version",
        "mr": "Marathi version"
      }
    }
  ]
}

Only include language keys for the requested languages. Do not add extra keys.`;

    const result = await model.generateContent(prompt);
    
    const text = result.response.text();
    const clean = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);

    if (!parsed.emotion || !Array.isArray(parsed.quotes) || parsed.quotes.length !== 5) {
      throw new Error("INVALID_GEMINI_RESPONSE");
    }

    return parsed;

  } catch (error) {
    console.error('[FALLBACK TRIGGERED] Status:', error.status, 'Message:', error.message);
    return getFallbackQuotes(inputText);
  }
};

