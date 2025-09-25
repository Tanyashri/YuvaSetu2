import { jobs as mockJobs } from '@/lib/mock-data';
import EmployerDashboardClientPage from './client-page';

export default function EmployerDashboardPage() {
  // Fetch data on the server
  const jobs = mockJobs;

  return <EmployerDashboardClientPage initialJobs={jobs} />;
}
