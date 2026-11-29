import { redirect } from "next/navigation";
import { isAdmin, isAdminConfigured } from "@/lib/auth";
import AdminLogin from "@/components/AdminLogin";

export const dynamic = "force-dynamic";

export default async function AdminIndex() {
  if (await isAdmin()) redirect("/admin/quotes");
  return <AdminLogin configured={isAdminConfigured()} />;
}
