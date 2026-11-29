// Server-only Cloudinary helpers.
import { v2 as cloudinary } from "cloudinary";

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
export const WORKS_FOLDER = process.env.CLOUDINARY_FOLDER || "tree-service/works";

export function cloudinaryConfigured() {
  return Boolean(cloudName && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);
}

function init() {
  cloudinary.config({
    cloud_name: cloudName,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

/** Signed params so the browser can upload straight to Cloudinary (avoids server body-size limits). */
export function signUpload() {
  init();
  const timestamp = Math.round(Date.now() / 1000);
  const folder = WORKS_FOLDER;
  const signature = cloudinary.utils.api_sign_request({ timestamp, folder }, process.env.CLOUDINARY_API_SECRET);
  return { cloudName, apiKey: process.env.CLOUDINARY_API_KEY, timestamp, folder, signature };
}

export async function deleteImage(publicId) {
  if (!publicId || !cloudinaryConfigured()) return;
  try {
    init();
    await cloudinary.uploader.destroy(publicId, { invalidate: true });
  } catch (err) {
    console.error("[cloudinary.destroy]", err.message);
  }
}

/** Only accept images that really live in OUR Cloudinary folder (blocks arbitrary URLs). */
export function isOwnImage(url, publicId) {
  return (
    typeof url === "string" &&
    typeof publicId === "string" &&
    url.startsWith(`https://res.cloudinary.com/${cloudName}/`) &&
    publicId.startsWith(`${WORKS_FOLDER}/`)
  );
}
