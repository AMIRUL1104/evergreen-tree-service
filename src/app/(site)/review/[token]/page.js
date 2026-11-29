import Link from "next/link";
import { siteConfig } from "@/config/siteConfig";
import { lookupInvite } from "@/lib/reviews";
import { btnOutline, btnPrimary, card, container, sectionPad } from "@/lib/ui";
import PageHeader from "@/components/PageHeader";
import InviteReviewForm from "@/components/InviteReviewForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leave a Review", robots: { index: false, follow: false } };

const MESSAGES = {
  used: { title: "This link was already used", text: "Thank you — we've already received your review for this job." },
  expired: { title: "This link has expired", text: "Review links are valid for a limited time. You can still share your experience on our reviews page." },
  invalid: { title: "This link isn't valid", text: "Please check that you copied the whole link, or share your experience on our reviews page." },
  error: { title: "Something went wrong", text: "We couldn't load this page. Please try again in a moment." },
};

export default async function InviteReviewPage({ params }) {
  const { token } = await params;
  const { status, invite } = await lookupInvite(token);
  const msg = MESSAGES[status];

  return (
    <>
      <PageHeader title="How did we do?" text={`Your feedback helps ${siteConfig.name} and your neighbors.`} />
      <section className={sectionPad}>
        <div className={`${container} max-w-xl`}>
          <div className={`${card} p-6 sm:p-8`}>
            {status === "valid" ? (
              <InviteReviewForm token={token} invite={invite} />
            ) : (
              <div className="py-4 text-center">
                <h2 className="text-xl font-extrabold text-pine">{msg.title}</h2>
                <p className="mt-2 text-slate-600">{msg.text}</p>
                <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                  <Link href="/reviews" className={btnPrimary}>Go to reviews</Link>
                  <a href={`tel:${siteConfig.phoneHref}`} className={btnOutline}>Call {siteConfig.phone}</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
