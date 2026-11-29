import { assertAdminPage } from "@/lib/auth";
import { getQuotes } from "@/lib/adminData";
import AdminShell from "@/components/admin/AdminShell";
import QuotesManager from "@/components/admin/QuotesManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Quote Requests" };

export default async function QuotesPage() {
  await assertAdminPage();
  const { data, error } = await getQuotes();
  return (
    <AdminShell title="Quote Requests" subtitle="Search, filter and manage every estimate request." error={error}>
      <QuotesManager quotes={data} />
    </AdminShell>
  );
}
