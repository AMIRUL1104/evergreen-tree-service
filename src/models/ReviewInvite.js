import mongoose from "mongoose";

// One-time review link. Only a SHA-256 hash of the token is stored.
const ReviewInviteSchema = new mongoose.Schema(
  {
    tokenHash: { type: String, required: true, unique: true },
    quoteId: { type: mongoose.Schema.Types.ObjectId, ref: "Quote", required: true, index: true },
    name: { type: String, required: true, maxlength: 100 },
    service: { type: String, required: true, maxlength: 100 },
    city: { type: String, default: "", maxlength: 100 },
    expiresAt: { type: Date, required: true },
    usedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default mongoose.models.ReviewInvite || mongoose.model("ReviewInvite", ReviewInviteSchema);
