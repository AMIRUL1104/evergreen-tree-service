import ToastProvider from "@/components/admin/ToastProvider";

export const metadata = {
  title: { default: "Admin", template: "%s | Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }) {
  return (
    <ToastProvider>
      <div className="min-h-screen bg-slate-100">{children}</div>
    </ToastProvider>
  );
}
