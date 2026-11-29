import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    city: { type: String, required: true, trim: true, maxlength: 80 },
    service: { type: String, required: true, trim: true, maxlength: 100 },
    text: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
    rating: { type: Number, required: true, min: 1, max: 5, default: 5 },
    // PRIVATE: optional, only visible to the admin, never rendered on the public site.
    email: { type: String, trim: true, lowercase: true, maxlength: 150, default: "" },
    verified: { type: Boolean, default: false }, // true only when submitted through an invite link
    source: { type: String, enum: ["open", "invited"], default: "open" },
    quoteId: { type: mongoose.Schema.Types.ObjectId, ref: "Quote", default: null },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

ReviewSchema.index({ approved: 1, createdAt: -1 });

export default mongoose.models.Review || mongoose.model("Review", ReviewSchema);
