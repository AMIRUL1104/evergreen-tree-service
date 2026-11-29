// Server-only helpers for one-time review links.
import { createHash, randomBytes } from "crypto";
import connectDB from "@/lib/mongodb";
import ReviewInvite from "@/models/ReviewInvite";
import { reviewConfig } from "@/config/reviewConfig";

export const INVITE_DAYS = reviewConfig.inviteDays;
export const TOKEN_RE = /^[A-Za-z0-9_-]{20,64}$/;
export const hashToken = (t) => createHash("sha256").update(String(t)).digest("hex");
export const newToken = () => randomBytes(24).toString("base64url");

/** → { status: "valid" | "used" | "expired" | "invalid" | "error", invite? } */
export async function lookupInvite(token) {
  if (!TOKEN_RE.test(String(token))) return { status: "invalid" };
  try {
    await connectDB();
    const inv = await ReviewInvite.findOne({ tokenHash: hashToken(token) }).lean();
    if (!inv) return { status: "invalid" };
    if (inv.usedAt) return { status: "used" };
    if (new Date(inv.expiresAt) <= new Date()) return { status: "expired" };
    return { status: "valid", invite: { name: inv.name, service: inv.service, city: inv.city } };
  } catch (err) {
    console.error("[lookupInvite]", err.message);
    return { status: "error" };
  }
}
