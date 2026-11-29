import connectDB from "@/lib/mongodb";
import Review from "@/models/Review";

/** Approved reviews for the public site. Never throws — site works even if DB is down. */
export async function getApprovedReviews(limit = 9) {
  try {
    await connectDB();
    const docs = await Review.find({ approved: true }).sort({ createdAt: -1 }).limit(limit).lean();
    return docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      city: d.city,
      service: d.service,
      text: d.text,
      rating: d.rating,
    }));
  } catch (err) {
    console.error("[getApprovedReviews]", err.message);
    return [];
  }
}
