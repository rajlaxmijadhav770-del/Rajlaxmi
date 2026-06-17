import QuoteItem from '../models/QuoteItem.js';
import QuoteSession from '../models/QuoteSession.js';
import { successResponse, errorResponse } from '../utils/responseHelper.js';

export const getFavorites = async (req, res, next) => {
  try {
    const userSessions = await QuoteSession.find({ userId: req.user.userId });
    const sessionIds = userSessions.map(s => s._id);

    const favorites = await QuoteItem.find({ 
      sessionId: { $in: sessionIds }, 
      isFavorite: true 
    }).sort({ createdAt: -1 });

    const formattedFavorites = favorites.map(f => ({
      id: f._id.toString(),
      sessionId: f.sessionId.toString(),
      languageCode: f.languageCode,
      translations: { [f.languageCode]: f.quoteText },
      isFavorite: true,
      quoteIndex: f.quoteIndex
    }));

    return successResponse(res, formattedFavorites);
  } catch (error) {
    next(error);
  }
};

export const addFavorite = async (req, res, next) => {
  try {
    const { quoteItemId } = req.body;
    if (!quoteItemId) {
      return errorResponse(res, "quoteItemId is required", 400);
    }

    const item = await QuoteItem.findById(quoteItemId);
    if (!item) {
      return errorResponse(res, "QuoteItem not found", 404);
    }

    const session = await QuoteSession.findById(item.sessionId);
    if (!session || session.userId.toString() !== req.user.userId) {
      return errorResponse(res, "Forbidden", 403);
    }

    item.isFavorite = true;
    await item.save();

    return successResponse(res, item);
  } catch (error) {
    next(error);
  }
};

export const removeFavorite = async (req, res, next) => {
  try {
    const item = await QuoteItem.findById(req.params.id);
    if (!item) {
      return errorResponse(res, "QuoteItem not found", 404);
    }

    const session = await QuoteSession.findById(item.sessionId);
    if (!session || session.userId.toString() !== req.user.userId) {
      return errorResponse(res, "Forbidden", 403);
    }

    item.isFavorite = false;
    await item.save();

    return successResponse(res, item);
  } catch (error) {
    next(error);
  }
};
