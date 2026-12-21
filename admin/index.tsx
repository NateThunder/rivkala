import AdminShell from "@/admin/components/admin-shell";
import AdminLogin from "@/admin/components/admin-login";
import { getAdminSession } from "@/backend/auth/auth";


export const metadata = {
  title: "Admin | Rivkala",
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) return <AdminLogin />;
  return <AdminShell username={session.username} />;
}
