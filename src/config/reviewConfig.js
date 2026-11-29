import { siteConfig } from "@/config/siteConfig";

export const reviewConfig = {
  inviteDays: 30,

  // Shown next to reviews (EU Omnibus: say whether/how reviews are verified).
  policy:
    "Reviews marked “Verified Customer” were written through a personal link we sent after completing a job. Other reviews are submitted openly and are not verified. We only remove spam, abusive or fake reviews — never because a review is critical.",
  shortNote: "“Verified Customer” = review left via a personal link sent after a completed job.",

  // Message the admin copies from the quote card. Placeholders: {firstName} {business} {service} {link} {days} {phone}
  requestTemplate:
    "Hi {firstName},\n\nThank you for choosing {business} for your {service}. We hope you're happy with the result!\n\nIf you have a minute, we'd really appreciate your honest feedback. You can leave a review here:\n{link}\n\nThis personal link is valid for {days} days.\n\nThank you!\n{business} • {phone}",
};

export function buildReviewMessage({ fullName, service, link }) {
  const firstName = String(fullName || "").trim().split(/\s+/)[0] || "there";
  const vars = {
    firstName,
    business: siteConfig.name,
    service: String(service || "tree service").toLowerCase(),
    link,
    days: reviewConfig.inviteDays,
    phone: siteConfig.phone,
  };
  return reviewConfig.requestTemplate.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? ""));
}
