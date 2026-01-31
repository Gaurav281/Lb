import mongoose from "mongoose";

const unlockSchema = new mongoose.Schema({
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  productSlug: {
    type: String,
    required: true,
    index: true
  },
  progress: {
    type: Number,
    default: 0
  },
  expiresAt: {
    type: Date,
    required: true
  }
});

/* Auto-delete expired unlock sessions */
unlockSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Unlock", unlockSchema);
