import QuoteSession from '../models/QuoteSession.js';
import QuoteItem from '../models/QuoteItem.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

export const getHistory = async (req, res, next) => {
  try {
    const sessions = await QuoteSession.find({ userId: req.user.userId }).sort({ createdAt: -1 });
    
    const sessionIds = sessions.map(s => s._id);
    const allItems = await QuoteItem.find({ sessionId: { $in: sessionIds } });

    const formattedSessions = sessions.map(session => {
      const itemsForSession = allItems.filter(item => item.sessionId.equals(session._id));
      
      const quotesMap = {};
      itemsForSession.forEach(item => {
        if (!quotesMap[item.quoteIndex]) {
          quotesMap[item.quoteIndex] = {
            quoteIndex: item.quoteIndex,
            quoteItemIds: {},
            translations: {}
          };
        }
        quotesMap[item.quoteIndex].quoteItemIds[item.languageCode] = item._id.toString();
        quotesMap[item.quoteIndex].translations[item.languageCode] = item.quoteText;
      });

      return {
        id: session._id.toString(),
        prompt: session.inputText,
        emotion: session.detectedEmotion,
        date: session.createdAt,
        quotes: Object.values(quotesMap)
      };
    });

    return successResponse(res, formattedSessions);
  } catch (error) {
    next(error);
  }
};

export const getHistoryById = async (req, res, next) => {
  try {
    const session = await QuoteSession.findById(req.params.id);
    if (!session) {
      return errorResponse(res, "Session not found", 404);
    }
    
    if (session.userId.toString() !== req.user.userId) {
      return errorResponse(res, "Forbidden", 403);
    }

    const items = await QuoteItem.find({ sessionId: session._id });
    
    const quotesMap = {};
    items.forEach(item => {
      if (!quotesMap[item.quoteIndex]) {
        quotesMap[item.quoteIndex] = {
          quoteIndex: item.quoteIndex,
          quoteItemIds: {},
          translations: {}
        };
      }
      quotesMap[item.quoteIndex].quoteItemIds[item.languageCode] = item._id.toString();
      quotesMap[item.quoteIndex].translations[item.languageCode] = item.quoteText;
    });

    const formattedSession = {
      id: session._id.toString(),
      prompt: session.inputText,
      emotion: session.detectedEmotion,
      date: session.createdAt,
      quotes: Object.values(quotesMap)
    };

    return successResponse(res, formattedSession);
  } catch (error) {
    next(error);
  }
};

export const deleteHistory = async (req, res, next) => {
  try {
    const session = await QuoteSession.findById(req.params.id);
    if (!session) {
      return errorResponse(res, "Session not found", 404);
    }

    if (session.userId.toString() !== req.user.userId) {
      return errorResponse(res, "Forbidden", 403);
    }

    await QuoteItem.deleteMany({ sessionId: session._id });
    await session.deleteOne();

    return successResponse(res, null, "History deleted successfully", 200);
  } catch (error) {
    next(error);
  }
};
