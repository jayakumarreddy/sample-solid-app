import { createResource } from "solid-js";
import { fetchPrdDashboardData } from "../api/api";
import Dashboard from "../components/Dashboard";

export default function PrdDashboard() {
  const [dashboards] = createResource(fetchPrdDashboardData);

  return (
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold mb-4">PRD Dashboard</h1>

      <Dashboard data={dashboards} />
    </div>
  );
}
