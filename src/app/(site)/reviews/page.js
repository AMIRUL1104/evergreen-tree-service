import { siteConfig } from "@/config/siteConfig";
import { getApprovedReviews, getReviewStats } from "@/lib/data";
import { container, sectionPad } from "@/lib/ui";
import PageHeader from "@/components/PageHeader";
import ReviewsBrowser from "@/components/ReviewsBrowser";
import CTABanner from "@/components/CTABanner";

export const revalidate = 300; // admin actions also revalidate "/" ; this page refreshes within 5 min

export const metadata = {
  title: "Customer Reviews",
  description: `Read reviews from ${siteConfig.name} customers in ${siteConfig.city}, ${siteConfig.state} — or share your own experience.`,
};

export default async function ReviewsPage() {
  const [reviews, stats] = await Promise.all([getApprovedReviews(500), getReviewStats()]);
  return (
    <>
      <PageHeader title="Customer Reviews" text="Honest feedback from real homeowners. Tell us how we did." />
      <section className={sectionPad}>
        <div className={container}>
          <ReviewsBrowser reviews={reviews} stats={stats} />
        </div>
      </section>
      <CTABanner />
    </>
  );
}
