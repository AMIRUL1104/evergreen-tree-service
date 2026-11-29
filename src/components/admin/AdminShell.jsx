import { getAdminCounts } from "@/lib/adminData";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminShell({ title, subtitle, error, children }) {
  const counts = await getAdminCounts();
  return (
    <div className="lg:flex">
      <AdminSidebar counts={counts} />
      <div className="min-w-0 flex-1">
        <header className="border-b border-slate-200 bg-white px-4 py-6 sm:px-8">
          <h1 className="text-2xl font-extrabold tracking-tight text-pine">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-slate-600">{subtitle}</p>}
        </header>
        <main className="space-y-6 p-4 sm:p-8">
          {error && <p className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-800">{error}</p>}
          {children}
        </main>
      </div>
    </div>
  );
}
