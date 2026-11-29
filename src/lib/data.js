import connectDB from "@/lib/mongodb";
import Review from "@/models/Review";
import Work from "@/models/Work";
import { siteConfig } from "@/config/siteConfig";
import { cldUrl } from "@/lib/cloudinaryUrl";

/** Approved reviews for the public site. Never throws — site works even if DB is down. */
export async function getApprovedReviews(limit = 24) {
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
      verified: Boolean(d.verified),
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : "",
    }));
  } catch (err) {
    console.error("[getApprovedReviews]", err.message);
    return [];
  }
}

/** Average + distribution across ALL approved reviews. */
export async function getReviewStats() {
  const empty = { count: 0, avg: 0, dist: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 } };
  try {
    await connectDB();
    const rows = await Review.aggregate([
      { $match: { approved: true } },
      { $group: { _id: "$rating", n: { $sum: 1 } } },
    ]);
    const dist = { ...empty.dist };
    let count = 0;
    let sum = 0;
    for (const r of rows) {
      if (dist[r._id] === undefined) continue;
      dist[r._id] = r.n;
      count += r.n;
      sum += r._id * r.n;
    }
    return { count, avg: count ? Math.round((sum / count) * 10) / 10 : 0, dist };
  } catch (err) {
    console.error("[getReviewStats]", err.message);
    return empty;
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
