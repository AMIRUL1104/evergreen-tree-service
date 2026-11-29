import connectDB from "@/lib/mongodb";
import { isAdmin, isAdminConfigured } from "@/lib/auth";
import Quote from "@/models/Quote";
import Review from "@/models/Review";
import { siteConfig } from "@/config/siteConfig";
import { approveReview, deleteReview, logoutAction, setQuoteStatus } from "./actions";
import AdminLogin from "@/components/AdminLogin";
import Stars from "@/components/Stars";
import { card, container } from "@/lib/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin", robots: { index: false, follow: false } };

const STATUSES = ["New", "Contacted", "Completed"];
const badge = {
  New: "border-harvest bg-harvest/15 text-harvest-dark",
  Contacted: "border-blue-600 bg-blue-50 text-blue-800",
  Completed: "border-pine bg-pine/10 text-pine",
};
const fmt = (d) => new Date(d).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
const urgencyLabel = (v) => siteConfig.urgencyOptions.find((u) => u.value === v)?.label ?? v;

export default async function AdminPage() {
  if (!(await isAdmin())) {
    return <div className={container}><AdminLogin configured={isAdminConfigured()} /></div>;
  }

  let quotes = [];
  let reviews = [];
  let dbError = false;
  try {
    await connectDB();
    [quotes, reviews] = await Promise.all([
      Quote.find().sort({ createdAt: -1 }).limit(200).lean(),
      Review.find().sort({ approved: 1, createdAt: -1 }).limit(200).lean(),
    ]);
  } catch (err) {
    console.error("[admin]", err.message);
    dbError = true;
  }

  return (
    <div className={`${container} space-y-12 py-10`}>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-extrabold text-pine">Admin Dashboard</h1>
        <form action={logoutAction}>
          <button className="min-h-11 rounded-lg border-2 border-pine px-4 font-bold text-pine active:bg-pine/10">Log out</button>
        </form>
      </div>

      {dbError && <p className="rounded-lg border-2 border-red-300 bg-red-50 p-4 text-red-800">Could not connect to the database. Check MONGODB_URI.</p>}

      <section>
        <h2 className="text-xl font-extrabold text-pine">Quote Requests ({quotes.length})</h2>
        <div className="mt-4 space-y-4">
          {quotes.length === 0 && <p className="text-slate-600">No requests yet.</p>}
          {quotes.map((q) => (
            <article key={String(q._id)} className={`${card} p-5`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{q.fullName}</h3>
                  <p className="text-sm text-slate-600">{fmt(q.createdAt)}</p>
                </div>
                <span className={`rounded-full border-2 px-3 py-1 text-sm font-bold ${badge[q.status]}`}>{q.status}</span>
              </div>
              <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                <div><dt className="inline font-semibold">Phone: </dt><dd className="inline"><a className="underline" href={`tel:${q.phone}`}>{q.phone}</a></dd></div>
                <div><dt className="inline font-semibold">Email: </dt><dd className="inline break-all">{q.email || "—"}</dd></div>
                <div><dt className="inline font-semibold">City/ZIP: </dt><dd className="inline">{q.cityZip}</dd></div>
                <div><dt className="inline font-semibold">Service: </dt><dd className="inline">{q.service}</dd></div>
                <div><dt className="inline font-semibold">Urgency: </dt><dd className="inline">{urgencyLabel(q.urgency)}</dd></div>
                <div><dt className="inline font-semibold">Preferred date: </dt><dd className="inline">{q.preferredDate || "—"}</dd></div>
              </dl>
              {q.details && <p className="mt-3 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm">{q.details}</p>}
              <form action={setQuoteStatus} className="mt-4 flex flex-wrap gap-2">
                <input type="hidden" name="id" value={String(q._id)} />
                {STATUSES.map((s) => (
                  <button
                    key={s}
                    name="status"
                    value={s}
                    disabled={q.status === s}
                    className="min-h-10 rounded-lg border-2 border-pine px-3 text-sm font-bold text-pine active:bg-pine/10 disabled:bg-pine disabled:text-white"
                  >
                    {s}
                  </button>
                ))}
              </form>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-extrabold text-pine">Customer Reviews ({reviews.length})</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {reviews.length === 0 && <p className="text-slate-600">No reviews yet.</p>}
          {reviews.map((r) => (
            <article key={String(r._id)} className={`${card} p-5`}>
              <div className="flex items-center justify-between gap-3">
                <Stars rating={r.rating} />
                <span className={`rounded-full border-2 px-3 py-1 text-xs font-bold ${r.approved ? badge.Completed : badge.New}`}>
                  {r.approved ? "Approved" : "Pending"}
                </span>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm">{r.text}</p>
              <p className="mt-3 text-sm text-slate-600"><strong className="text-ink">{r.name}</strong> • {r.city} • {r.service}</p>
              <p className="text-xs text-slate-500">{fmt(r.createdAt)}</p>
              <div className="mt-4 flex gap-2">
                {!r.approved && (
                  <form action={approveReview}>
                    <input type="hidden" name="id" value={String(r._id)} />
                    <button className="min-h-10 rounded-lg border-2 border-pine bg-pine px-4 text-sm font-bold text-white active:bg-pine-light">Approve</button>
                  </form>
                )}
                <form action={deleteReview}>
                  <input type="hidden" name="id" value={String(r._id)} />
                  <button className="min-h-10 rounded-lg border-2 border-red-700 px-4 text-sm font-bold text-red-700 active:bg-red-50">Delete</button>
                </form>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
