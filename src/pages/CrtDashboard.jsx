import { createMemo, createResource, Show } from "solid-js";
import Table from "../components/Table";
import { fetchCrtDashboardData } from "../api/api";
import Dashboard from "../components/Dashboard";

export default function CrtDashboard() {
  const [dashboards] = createResource(fetchCrtDashboardData);
  console.log("Dashboards Data:", dashboards());

  return (
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold mb-4">CRT Dashboard</h1>

      <Dashboard data={dashboards} />
    </div>
  );
}
