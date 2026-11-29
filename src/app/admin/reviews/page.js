import { assertAdminPage } from "@/lib/auth";
import { getReviews } from "@/lib/adminData";
import AdminShell from "@/components/admin/AdminShell";
import ReviewsManager from "@/components/admin/ReviewsManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Customer Reviews" };

export default async function ReviewsPage() {
  await assertAdminPage();
  const { data, error } = await getReviews();
  return (
    <AdminShell title="Customer Reviews" subtitle="Only approved reviews appear on your website." error={error}>
      <ReviewsManager reviews={data} />
    </AdminShell>
  );
}
