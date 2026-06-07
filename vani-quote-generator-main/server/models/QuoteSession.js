import mongoose from 'mongoose';

const QuoteSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  inputText: { type: String, required: true, trim: true },
  detectedEmotion: { type: String, trim: true },
  createdAt: { type: Date, default: Date.now, index: true }
});

export default mongoose.model('QuoteSession', QuoteSessionSchema);
