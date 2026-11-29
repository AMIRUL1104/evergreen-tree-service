import { getApprovedReviews, getWorks } from "@/lib/data";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import GalleryPreview from "@/components/GalleryPreview";
import ReviewsSection from "@/components/ReviewsSection";
import ServiceAreas from "@/components/ServiceAreas";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";

export const revalidate = 300; // ISR; admin actions also revalidate "/" instantly

export default async function HomePage() {
  const [reviews, works] = await Promise.all([getApprovedReviews(), getWorks(4)]);
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <GalleryPreview works={works} />
      <ReviewsSection reviews={reviews} />
      <ServiceAreas />
      <FAQ />
      <CTABanner />
    </>
  );
}
