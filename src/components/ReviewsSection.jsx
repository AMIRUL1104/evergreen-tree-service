import Link from "next/link";
import { Star } from "lucide-react";
import { reviewConfig } from "@/config/reviewConfig";
import { btnPrimary, container, sectionPad } from "@/lib/ui";
import Carousel from "@/components/Carousel";
import ReviewCard from "@/components/ReviewCard";
import ReviewModal from "@/components/ReviewModal";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function ReviewsSection({ reviews, stats }) {
  return (
    <section className={`${sectionPad} bg-gradient-to-b from-alabaster via-white to-alabaster`}>
      <div className={container}>
        <SectionTitle
          eyebrow="Reviews"
          title="What Our Customers Say"
          text="Honest feedback from homeowners we've worked with."
        />

        {stats.count > 0 && (
          <Reveal className="mt-6 flex justify-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
              <Star className="h-4 w-4 fill-harvest text-harvest" aria-hidden="true" />
              <span className="font-extrabold text-pine">{stats.avg.toFixed(1)}</span> average • {stats.count} review{stats.count === 1 ? "" : "s"}
            </p>
          </Reveal>
        )}

        {reviews.length > 0 ? (
          <Reveal className="mt-12">
            <Carousel layout="reviews" label="Customer reviews">
              {reviews.map((r) => <ReviewCard key={r.id} review={r} clamp />)}
            </Carousel>
          </Reveal>
        ) : (
          <p className="mt-10 text-center text-slate-600">No reviews yet — be the first to share your experience!</p>
        )}

        <p className="mt-8 text-center text-xs text-slate-500">{reviewConfig.shortNote}</p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/reviews" className={btnPrimary}>Read All Reviews</Link>
          <ReviewModal />
        </div>
      </div>
    </section>
  );
}
