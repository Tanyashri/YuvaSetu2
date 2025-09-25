import DashboardLayout from '@/components/dashboard/dashboard-layout';

export default function EmployerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout requiredRole="employer">{children}</DashboardLayout>;
}
