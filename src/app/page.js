import { getApprovedReviews } from "@/lib/data";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import WhyChooseUs from "@/components/WhyChooseUs";
import GalleryPreview from "@/components/GalleryPreview";
import ReviewsSection from "@/components/ReviewsSection";
import ServiceAreas from "@/components/ServiceAreas";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/CTABanner";

export const revalidate = 300; // ISR; approving a review also revalidates "/" instantly

export default async function HomePage() {
  const reviews = await getApprovedReviews();
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <GalleryPreview />
      <ReviewsSection reviews={reviews} />
      <ServiceAreas />
      <FAQ />
      <CTABanner />
    </>
  );
}
