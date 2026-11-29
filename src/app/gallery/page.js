import { siteConfig } from "@/config/siteConfig";
import { container, sectionPad } from "@/lib/ui";
import PageHeader from "@/components/PageHeader";
import GalleryFilter from "@/components/GalleryFilter";
import CTABanner from "@/components/CTABanner";

export const metadata = {
  title: "Our Work",
  description: `Before & after photos of tree removal, pruning and storm cleanup projects in ${siteConfig.city}, ${siteConfig.state}.`,
};

export default function GalleryPage() {
  const filters = siteConfig.services.map((s) => ({ slug: s.slug, label: s.title }));
  return (
    <>
      <PageHeader title="Our Work" text="Browse completed projects. Tap Before / After on any card to compare." />
      <section className={sectionPad}>
        <div className={container}>
          <GalleryFilter items={siteConfig.gallery} filters={filters} />
        </div>
      </section>
      <CTABanner />
    </>
  );
}
