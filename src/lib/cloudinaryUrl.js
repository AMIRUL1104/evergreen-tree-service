// Client-safe helper (no SDK). Adds auto format/quality + max width to a Cloudinary URL.
export function cldUrl(url, width = 900) {
  if (typeof url !== "string" || !url.includes("/upload/")) return url;
  return url.replace("/upload/", `/upload/f_auto,q_auto,c_limit,w_${width}/`);
}
