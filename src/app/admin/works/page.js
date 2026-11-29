import { assertAdminPage } from "@/lib/auth";
import { getAdminWorks } from "@/lib/adminData";
import AdminShell from "@/components/admin/AdminShell";
import WorksManager from "@/components/admin/WorksManager";

export const dynamic = "force-dynamic";
export const metadata = { title: "Recent Work" };

export default async function WorksPage() {
  await assertAdminPage();
  const { data, error } = await getAdminWorks();
  return (
    <AdminShell title="Recent Work" subtitle="Add, edit and remove before & after projects shown on your website." error={error}>
      <WorksManager works={data} />
    </AdminShell>
  );
}
