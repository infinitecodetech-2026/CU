import { createFileRoute, Outlet } from "@tanstack/react-router";
import AdminShell from "@/components/admin/AdminShell";
import AdminLoginScreen from "@/components/admin/AdminLoginScreen";
import { useData } from "@/lib/store";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [{ title: "Admin Dashboard — CU Batch 18" }],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const { admin, isReady } = useData();

  if (!isReady) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#F4F6EE] text-[13px] text-ink/45">
        Loading dashboard…
      </div>
    );
  }

  if (!admin) return <AdminLoginScreen />;

  return (
    <AdminShell>
      <Outlet />
    </AdminShell>
  );
}