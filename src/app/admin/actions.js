"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import { createSession, destroySession, requireAdmin, verifyPassword } from "@/lib/auth";
import { cloudinaryConfigured, deleteImage, isOwnImage, signUpload } from "@/lib/cloudinary";
import { siteConfig } from "@/config/siteConfig";
import Quote from "@/models/Quote";
import Review from "@/models/Review";
import ReviewInvite from "@/models/ReviewInvite";
import { hashToken, INVITE_DAYS, newToken } from "@/lib/reviews";
import Work from "@/models/Work";

const STATUSES = ["New", "Contacted", "Completed"];
const ok = () => ({ ok: true });
const bad = (error) => ({ ok: false, error });
const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const validId = (id) => typeof id === "string" && mongoose.isValidObjectId(id);

// Every action below starts with requireAdmin(): Server Actions are public POST endpoints.

/* ---------- auth ---------- */
export async function loginAction(_prev, formData) {
  await new Promise((r) => setTimeout(r, 700)); // slows brute-force attempts
  if (!verifyPassword(String(formData.get("password") ?? ""))) return { error: "Incorrect password." };
  await createSession();
  redirect("/admin/quotes");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin");
}

/* ---------- quotes ---------- */
export async function setQuoteStatus(id, status) {
  await requireAdmin();
  if (!validId(id) || !STATUSES.includes(status)) return bad("Invalid request.");
  try {
    await connectDB();
    await Quote.updateOne({ _id: id }, { $set: { status } });
    revalidatePath("/admin", "layout");
    return ok();
  } catch (err) {
    console.error("[setQuoteStatus]", err.message);
    return bad("Database error.");
  }
}

export async function deleteQuote(id) {
  await requireAdmin();
  if (!validId(id)) return bad("Invalid request.");
  try {
    await connectDB();
    await Quote.deleteOne({ _id: id });
    revalidatePath("/admin", "layout");
    return ok();
  } catch (err) {
    console.error("[deleteQuote]", err.message);
    return bad("Database error.");
  }
}

/** Creates a fresh one-time review link for a COMPLETED job. Returns the raw token once. */
export async function createReviewInvite(quoteId) {
  await requireAdmin();
  if (!validId(quoteId)) return bad("Invalid request.");
  try {
    await connectDB();
    const quote = await Quote.findById(quoteId).lean();
    if (!quote) return bad("Request not found.");
    if (quote.status !== "Completed") return bad("Mark the job as Completed first.");
    if (await ReviewInvite.exists({ quoteId, usedAt: { $ne: null } })) {
      return bad("A review was already received for this job.");
    }
    const now = new Date();
    // Only the newest link stays valid.
    await ReviewInvite.updateMany({ quoteId, usedAt: null, expiresAt: { $gt: now } }, { $set: { expiresAt: now } });
    const token = newToken();
    await ReviewInvite.create({
      tokenHash: hashToken(token),
      quoteId,
      name: quote.fullName,
      service: quote.service,
      city: quote.cityZip,
      expiresAt: new Date(now.getTime() + INVITE_DAYS * 24 * 60 * 60 * 1000),
    });
    revalidatePath("/admin", "layout");
    return { ok: true, token, days: INVITE_DAYS };
  } catch (err) {
    console.error("[createReviewInvite]", err.message);
    return bad("Could not create the review link.");
  }
}

/* ---------- reviews ---------- */
export async function setReviewApproved(id, approved) {
  await requireAdmin();
  if (!validId(id) || typeof approved !== "boolean") return bad("Invalid request.");
  try {
    await connectDB();
    await Review.updateOne({ _id: id }, { $set: { approved } });
    revalidatePath("/admin", "layout");
    revalidatePath("/");
    return ok();
  } catch (err) {
    console.error("[setReviewApproved]", err.message);
    return bad("Database error.");
  }
}

export async function deleteReview(id) {
  await requireAdmin();
  if (!validId(id)) return bad("Invalid request.");
  try {
    await connectDB();
    await Review.deleteOne({ _id: id });
    revalidatePath("/admin", "layout");
    revalidatePath("/");
    return ok();
  } catch (err) {
    console.error("[deleteReview]", err.message);
    return bad("Database error.");
  }
}

/* ---------- recent work ---------- */
export async function getUploadSignature() {
  await requireAdmin();
  if (!cloudinaryConfigured()) {
    return bad("Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.");
  }
  return { ok: true, ...signUpload() };
}

function refreshWorkPages() {
  revalidatePath("/admin", "layout");
  revalidatePath("/");
  revalidatePath("/gallery");
}

function parseWorkFields(p) {
  const title = clean(p?.title, 120);
  const location = clean(p?.location, 100);
  const category = clean(p?.category, 60);
  if (title.length < 2) return { error: "Please enter a title." };
  if (!siteConfig.services.some((s) => s.slug === category)) return { error: "Choose a valid category." };
  return { fields: { title, location, category } };
}

export async function createWork(p) {
  await requireAdmin();
  const { fields, error } = parseWorkFields(p);
  if (error) return bad(error);
  if (!isOwnImage(p?.beforeUrl, p?.beforePublicId) || !isOwnImage(p?.afterUrl, p?.afterPublicId)) {
    return bad("Both before and after photos are required.");
  }
  try {
    await connectDB();
    await Work.create({
      ...fields,
      beforeUrl: p.beforeUrl,
      beforePublicId: p.beforePublicId,
      afterUrl: p.afterUrl,
      afterPublicId: p.afterPublicId,
    });
    refreshWorkPages();
    return ok();
  } catch (err) {
    console.error("[createWork]", err.message);
    return bad("Could not save the work.");
  }
}

export async function updateWork(id, p) {
  await requireAdmin();
  if (!validId(id)) return bad("Invalid request.");
  const { fields, error } = parseWorkFields(p);
  if (error) return bad(error);

  try {
    await connectDB();
    const doc = await Work.findById(id);
    if (!doc) return bad("Work not found.");

    const staleIds = [];
    for (const kind of ["before", "after"]) {
      const url = p?.[`${kind}Url`];
      const publicId = p?.[`${kind}PublicId`];
      if (url || publicId) {
        if (!isOwnImage(url, publicId)) return bad(`Invalid ${kind} photo.`);
        staleIds.push(doc[`${kind}PublicId`]);
        doc[`${kind}Url`] = url;
        doc[`${kind}PublicId`] = publicId;
      }
    }
    Object.assign(doc, fields);
    await doc.save();
    await Promise.all(staleIds.map(deleteImage)); // remove replaced photos from Cloudinary
    refreshWorkPages();
    return ok();
  } catch (err) {
    console.error("[updateWork]", err.message);
    return bad("Could not update the work.");
  }
}

export async function deleteWork(id) {
  await requireAdmin();
  if (!validId(id)) return bad("Invalid request.");
  try {
    await connectDB();
    const doc = await Work.findByIdAndDelete(id);
    if (doc) await Promise.all([deleteImage(doc.beforePublicId), deleteImage(doc.afterPublicId)]);
    refreshWorkPages();
    return ok();
  } catch (err) {
    console.error("[deleteWork]", err.message);
    return bad("Could not delete the work.");
  }
}
