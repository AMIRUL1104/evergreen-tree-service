import mongoose from "mongoose";

const QuoteSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    email: { type: String, trim: true, lowercase: true, maxlength: 150, default: "" },
    cityZip: { type: String, required: true, trim: true, maxlength: 100 },
    service: { type: String, required: true, trim: true, maxlength: 100 },
    urgency: { type: String, default: "flexible", maxlength: 50 },
    preferredDate: { type: String, default: "", maxlength: 20 },
    details: { type: String, default: "", trim: true, maxlength: 2000 },
    status: { type: String, enum: ["New", "Contacted", "Completed"], default: "New" },
  },
  { timestamps: true }
);

QuoteSchema.index({ createdAt: -1 });

export default mongoose.models.Quote || mongoose.model("Quote", QuoteSchema);
