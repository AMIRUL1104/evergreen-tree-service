"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import {
  createSession,
  destroySession,
  requireAdmin,
  verifyPassword,
} from "@/lib/auth";
import Quote from "@/models/Quote";
import Review from "@/models/Review";

const STATUSES = ["New", "Contacted", "Completed"];

export async function loginAction(_prev, formData) {
  await new Promise((r) => setTimeout(r, 400)); // slows brute-force attempts
  if (!verifyPassword(String(formData.get("password") ?? ""))) {
    return { error: "Incorrect password." };
  }
  await createSession();
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin");
}

export async function setQuoteStatus(formData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "");
  if (!mongoose.isValidObjectId(id) || !STATUSES.includes(status)) return;
  await connectDB();
  await Quote.updateOne({ _id: id }, { $set: { status } });
  revalidatePath("/admin");
}

export async function approveReview(formData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!mongoose.isValidObjectId(id)) return;
  await connectDB();
  await Review.updateOne({ _id: id }, { $set: { approved: true } });
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function deleteReview(formData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!mongoose.isValidObjectId(id)) return;
  await connectDB();
  await Review.deleteOne({ _id: id });
  revalidatePath("/admin");
  revalidatePath("/");
}
