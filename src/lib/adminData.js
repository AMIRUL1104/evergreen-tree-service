import connectDB from "@/lib/mongodb";
import Quote from "@/models/Quote";
import Review from "@/models/Review";
import ReviewInvite from "@/models/ReviewInvite";
import Work from "@/models/Work";

const iso = (d) => (d ? new Date(d).toISOString() : "");
const fail = (err, label) => {
  console.error(`[admin:${label}]`, err.message);
  return { data: [], error: "Could not load data. Check MONGODB_URI and your database connection." };
};

export async function getQuotes() {
  try {
    await connectDB();
    const docs = await Quote.find().sort({ createdAt: -1 }).limit(1000).lean();
    const invites = await ReviewInvite.find({ quoteId: { $in: docs.map((d) => d._id) } })
      .select("quoteId usedAt expiresAt")
      .lean();
    const now = Date.now();
    const reviewState = {};
    for (const inv of invites) {
      const k = String(inv.quoteId);
      if (inv.usedAt) reviewState[k] = "received";
      else if (reviewState[k] !== "received" && new Date(inv.expiresAt).getTime() > now) reviewState[k] = "requested";
    }
    return {
      error: null,
      data: docs.map((d) => ({
        reviewState: reviewState[String(d._id)] ?? "none",
        id: String(d._id),
        fullName: d.fullName,
        phone: d.phone,
        email: d.email || "",
        cityZip: d.cityZip,
        service: d.service,
        urgency: d.urgency || "flexible",
        preferredDate: d.preferredDate || "",
        details: d.details || "",
        status: d.status,
        createdAt: iso(d.createdAt),
      })),
    };
  } catch (err) {
    return fail(err, "quotes");
  }
}

export async function getReviews() {
  try {
    await connectDB();
    const docs = await Review.find().sort({ createdAt: -1 }).limit(1000).lean();
    return {
      error: null,
      data: docs.map((d) => ({
        id: String(d._id),
        name: d.name,
        city: d.city,
        service: d.service,
        text: d.text,
        rating: d.rating,
        email: d.email || "",
        verified: Boolean(d.verified),
        approved: Boolean(d.approved),
        createdAt: iso(d.createdAt),
      })),
    };
  } catch (err) {
    return fail(err, "reviews");
  }
}

export async function getAdminWorks() {
  try {
    await connectDB();
    const docs = await Work.find().sort({ createdAt: -1 }).limit(500).lean();
    return {
      error: null,
      data: docs.map((d) => ({
        id: String(d._id),
        title: d.title,
        location: d.location || "",
        category: d.category,
        before: d.beforeUrl,
        after: d.afterUrl,
        createdAt: iso(d.createdAt),
      })),
    };
  } catch (err) {
    return fail(err, "works");
  }
}

export async function getAdminCounts() {
  try {
    await connectDB();
    const [newQuotes, pendingReviews, works] = await Promise.all([
      Quote.countDocuments({ status: "New" }),
      Review.countDocuments({ approved: false }),
      Work.countDocuments(),
    ]);
    return { newQuotes, pendingReviews, works };
  } catch {
    return { newQuotes: 0, pendingReviews: 0, works: 0 };
  }
}
