import mongoose from "mongoose";

const WorkSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 120 },
    location: { type: String, trim: true, maxlength: 100, default: "" },
    category: { type: String, required: true, trim: true, maxlength: 60 }, // service slug
    beforeUrl: { type: String, required: true },
    beforePublicId: { type: String, required: true },
    afterUrl: { type: String, required: true },
    afterPublicId: { type: String, required: true },
  },
  { timestamps: true }
);

WorkSchema.index({ createdAt: -1 });

export default mongoose.models.Work || mongoose.model("Work", WorkSchema);
