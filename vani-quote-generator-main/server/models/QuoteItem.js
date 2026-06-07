import mongoose from 'mongoose';

const QuoteItemSchema = new mongoose.Schema({
  sessionId: { type: mongoose.Schema.Types.ObjectId, ref: 'QuoteSession', required: true, index: true },
  quoteIndex: { type: Number, required: true },
  languageCode: { type: String, required: true, trim: true, lowercase: true },
  quoteText: { type: String, required: true, trim: true },
  isFavorite: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

QuoteItemSchema.index({ sessionId: 1, quoteIndex: 1, languageCode: 1 }, { unique: true });

export default mongoose.model('QuoteItem', QuoteItemSchema);
