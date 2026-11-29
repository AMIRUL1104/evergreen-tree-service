"use server";

import connectDB from "@/lib/mongodb";
import Quote from "@/models/Quote";
import Review from "@/models/Review";
import ReviewInvite from "@/models/ReviewInvite";
import { hashToken, TOKEN_RE } from "@/lib/reviews";
import { siteConfig } from "@/config/siteConfig";

const clean = (v, max = 200) => String(v ?? "").trim().slice(0, max);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+()\d\s.-]{7,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

export async function submitQuote(_prev, formData) {
  // Honeypot: bots fill hidden fields. Pretend success, save nothing.
  if (clean(formData.get("website"))) return { ok: true };

  const values = {
    fullName: clean(formData.get("fullName"), 100),
    phone: clean(formData.get("phone"), 30),
    email: clean(formData.get("email"), 150).toLowerCase(),
    cityZip: clean(formData.get("cityZip"), 100),
    service: clean(formData.get("service"), 60),
    urgency: clean(formData.get("urgency"), 30) || "flexible",
    preferredDate: clean(formData.get("preferredDate"), 20),
    details: clean(formData.get("details"), 2000),
  };

  const errors = {};
  if (values.fullName.length < 2) errors.fullName = "Please enter your full name.";
  if (!PHONE_RE.test(values.phone)) errors.phone = "Enter a valid phone number.";
  if (values.email && !EMAIL_RE.test(values.email)) errors.email = "Enter a valid email address.";
  if (values.cityZip.length < 2) errors.cityZip = "Enter your city or ZIP code.";

  const svc = siteConfig.services.find((s) => s.slug === values.service);
  if (!svc && values.service !== "other") errors.service = "Please choose a service.";
  if (!siteConfig.urgencyOptions.some((u) => u.value === values.urgency)) values.urgency = "flexible";
  if (values.preferredDate && !DATE_RE.test(values.preferredDate)) errors.preferredDate = "Invalid date.";

  if (Object.keys(errors).length) {
    return { ok: false, errors, values, message: "Please fix the highlighted fields." };
  }

  try {
    await connectDB();
    await Quote.create({
      ...values,
      service: svc ? svc.title : "Other / Not sure",
    });
    return { ok: true };
  } catch (err) {
    console.error("[submitQuote]", err.message);
    return {
      ok: false,
      values,
      message: `Something went wrong. Please call us at ${siteConfig.phone}.`,
    };
  }
}

/** Open review (anyone, no account). Saved as UNVERIFIED + pending moderation. */
export async function submitReview(_prev, formData) {
  if (clean(formData.get("website"))) return { ok: true };

  const values = {
    name: clean(formData.get("name"), 80),
    city: clean(formData.get("city"), 80),
    service: clean(formData.get("service"), 100),
    rating: Number(formData.get("rating")),
    text: clean(formData.get("text"), 1000),
    email: clean(formData.get("email"), 150).toLowerCase(),
  };

  const errors = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (values.city.length < 2) errors.city = "Please enter your city.";
  if (!siteConfig.reviewServiceOptions.includes(values.service)) errors.service = "Choose a service.";
  if (!Number.isInteger(values.rating) || values.rating < 1 || values.rating > 5) errors.rating = "Choose a rating.";
  if (values.text.length < 10) errors.text = "Please write at least 10 characters.";
  if (values.email && !EMAIL_RE.test(values.email)) errors.email = "Enter a valid email or leave it empty.";

  if (Object.keys(errors).length) {
    return { ok: false, errors, values, message: "Please fix the highlighted fields." };
  }

  try {
    await connectDB();
    await Review.create({ ...values, approved: false, verified: false, source: "open" });
    return { ok: true };
  } catch (err) {
    console.error("[submitReview]", err.message);
    return { ok: false, values, message: "Could not save your review. Please try again later." };
  }
}

/** Review via a one-time personal link → saved as VERIFIED (still pending moderation). */
export async function submitInvitedReview(_prev, formData) {
  if (clean(formData.get("website"))) return { ok: true };

  const token = clean(formData.get("token"), 80);
  const values = {
    name: clean(formData.get("name"), 80),
    city: clean(formData.get("city"), 80),
    rating: Number(formData.get("rating")),
    text: clean(formData.get("text"), 1000),
    email: clean(formData.get("email"), 150).toLowerCase(),
  };

  const errors = {};
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (values.city.length < 2) errors.city = "Please enter your city.";
  if (!Number.isInteger(values.rating) || values.rating < 1 || values.rating > 5) errors.rating = "Choose a rating.";
  if (values.text.length < 10) errors.text = "Please write at least 10 characters.";
  if (values.email && !EMAIL_RE.test(values.email)) errors.email = "Enter a valid email or leave it empty.";
  if (Object.keys(errors).length) {
    return { ok: false, errors, values, message: "Please fix the highlighted fields." };
  }
  if (!TOKEN_RE.test(token)) return { ok: false, values, message: "This review link is not valid." };

  try {
    await connectDB();
    const now = new Date();
    // Atomic one-time use: only one request can flip usedAt from null.
    const invite = await ReviewInvite.findOneAndUpdate(
      { tokenHash: hashToken(token), usedAt: null, expiresAt: { $gt: now } },
      { $set: { usedAt: now } }
    );
    if (!invite) return { ok: false, values, message: "This review link has expired or was already used." };

    try {
      await Review.create({
        name: values.name,
        city: values.city,
        service: invite.service,
        rating: values.rating,
        text: values.text,
        email: values.email,
        approved: false,
        verified: true,
        source: "invited",
        quoteId: invite.quoteId,
      });
      return { ok: true };
    } catch (err) {
      await ReviewInvite.updateOne({ _id: invite._id }, { $set: { usedAt: null } }); // let them retry
      throw err;
    }
  } catch (err) {
    console.error("[submitInvitedReview]", err.message);
    return { ok: false, values, message: "Could not save your review. Please try again." };
  }
}
