import { siteConfig } from "@/config/siteConfig";
import { getWorks } from "@/lib/data";
import { container, sectionPad } from "@/lib/ui";
import PageHeader from "@/components/PageHeader";
import GalleryFilter from "@/components/GalleryFilter";
import CTABanner from "@/components/CTABanner";

export const revalidate = 300; // admin actions also revalidate "/gallery" instantly

export const metadata = {
  title: "Our Work",
  description: `Before & after photos of tree removal, pruning and storm cleanup projects in ${siteConfig.city}, ${siteConfig.state}.`,
};

export default async function GalleryPage() {
  const works = await getWorks(200);
  const filters = siteConfig.services.map((s) => ({ slug: s.slug, label: s.title }));
  return (
    <>
      <PageHeader title="Our Work" text="Browse completed projects. Tap Before / After on any card to compare." />
      <section className={sectionPad}>
        <div className={container}>
          <GalleryFilter items={works} filters={filters} />
        </div>
      </section>
      <CTABanner />
    </>
  );
}
