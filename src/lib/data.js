import connectDB from "@/lib/mongodb";
import Review from "@/models/Review";
import Work from "@/models/Work";
import { siteConfig } from "@/config/siteConfig";
import { cldUrl } from "@/lib/cloudinaryUrl";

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

/**
 * Recent work for the public site. Uses admin-added works from MongoDB;
 * falls back to the placeholder items in siteConfig when none exist yet.
 */
export async function getWorks(limit = 100) {
  try {
    await connectDB();
    const docs = await Work.find().sort({ createdAt: -1 }).limit(limit).lean();
    if (docs.length) {
      return docs.map((d) => ({
        id: String(d._id),
        title: d.title,
        location: d.location,
        category: d.category,
        before: cldUrl(d.beforeUrl, 900),
        after: cldUrl(d.afterUrl, 900),
      }));
    }
  } catch (err) {
    console.error("[getWorks]", err.message);
  }
  return siteConfig.gallery.slice(0, limit);
}
