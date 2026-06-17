import { generateContentFromGemini } from '../services/geminiService.js';
import { validateLanguages } from '../services/languageService.js';
import QuoteSession from '../models/QuoteSession.js';
import QuoteItem from '../models/QuoteItem.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

export const generate = async (req, res, next) => {
  try {
    let { inputText, languages } = req.body;
    
    if (!inputText || !inputText.trim()) {
      return errorResponse(res, "Input text is required", 400);
    }
    
    inputText = inputText.trim();
    const validatedLanguages = validateLanguages(languages);

    let geminiResult;
    try {
      geminiResult = await generateContentFromGemini(inputText, validatedLanguages);
    } catch (err) {
       console.error("Gemini Error:", err);
       return errorResponse(res, "Quote generation failed. Please try again.", 502);
    }

    const session = new QuoteSession({
      userId: req.user.userId,
      inputText,
      detectedEmotion: geminiResult.emotion
    });
    await session.save();

    const quoteItemsData = [];
    geminiResult.quotes.forEach(q => {
      validatedLanguages.forEach(lang => {
        if (q.translations[lang]) {
          quoteItemsData.push({
            sessionId: session._id,
            quoteIndex: q.quoteIndex,
            languageCode: lang,
            quoteText: q.translations[lang],
            isFavorite: false
          });
        }
      });
    });

    const savedItems = await QuoteItem.insertMany(quoteItemsData);

    const formattedQuotes = geminiResult.quotes.map(q => {
      const quoteItemIds = {};
      validatedLanguages.forEach(lang => {
        const found = savedItems.find(si => si.quoteIndex === q.quoteIndex && si.languageCode === lang);
        if (found) {
          quoteItemIds[lang] = found._id.toString();
        }
      });
      return {
        quoteIndex: q.quoteIndex,
        quoteItemIds,
        translations: q.translations
      };
    });

    return successResponse(res, {
      sessionId: session._id.toString(),
      inputText: session.inputText,
      emotion: session.detectedEmotion,
      quotes: formattedQuotes
    });

  } catch (error) {
    next(error);
  }
};
