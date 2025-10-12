import { createResource, createSignal, createMemo, Show } from "solid-js";
import {
  fetchCrtUserManagementData,
  fetchCrtDashboardData,
  submitUserManagementForm,
} from "../api/api";
import UserManagement from "../components/UserManagement";
import Select from "../components/Select";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { useAdmin } from "../context/AdminContext";

export default function CrtUserManagement() {
  const [users] = createResource(fetchCrtUserManagementData);
  const [dashboardResource] = createResource(fetchCrtDashboardData);
  const { isAdmin } = useAdmin();

  // Form state
  const [selectedDashboard, setSelectedDashboard] = createSignal("");
  const [selectedAdGroup, setSelectedAdGroup] = createSignal("");
  const [selectedStatus, setSelectedStatus] = createSignal("");

  // Select options
  const dashboardSelectOptions = createMemo(() => {
    if (
      dashboardResource.loading ||
      dashboardResource.error ||
      !dashboardResource()
    )
      return [];
    return dashboardResource().map((item) => ({
      id: item.dashboard_id,
      label: item.dashboard_name,
    }));
  });

  const selectOptions2 = [
    { code: "CAN_READ", name: "CAN_READ" },
    { code: "CAN_RUN", name: "CAN_RUN" },
    { code: "CAN_EDIT", name: "CAN_EDIT" },
    { code: "CAN_MANAGE", name: "CAN_MANAGE" },
    { code: "remove", name: "remove" },
  ];

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    await submitUserManagementForm({
      dashboard: selectedDashboard(),
      adGroup: selectedAdGroup(),
      status: selectedStatus(),
    });
  };

  return (
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold mb-4">CRT User Management</h1>
      <form
        class="flex gap-4 items-center mb-5 p-4 bg-white rounded-lg shadow border border-gray-200"
        onSubmit={handleSubmit}
        autocomplete="off"
      >
        <Select
          data={dashboardSelectOptions()}
          compareKey="id"
          displayKey="label"
          customOptionRenderer={(item) => (
            <div class="flex flex-col gap-1">
              <span>{item.label}</span>
              <span class="text-xs text-gray-500">{item.id}</span>
            </div>
          )}
          value={selectedDashboard()}
          onChange={setSelectedDashboard}
          placeholder="Select Dashboard"
        />
        <TextInput
          value={selectedAdGroup()}
          onChange={setSelectedAdGroup}
          placeholder="Ad Group"
        />
        <Select
          data={selectOptions2}
          compareKey="code"
          displayKey="name"
          value={selectedStatus()}
          onChange={setSelectedStatus}
          placeholder="Select.."
        />
        <Button
          type="submit"
          class="!w-100 !bg-blue-500 text-white focus:bg-blue-600"
        >
          Add Entity
        </Button>
      </form>

      {/* Admin-only section */}
      <Show when={isAdmin()}>
        <div class="flex justify-end mb-5">
          <Button
            type="button"
            class="!w-60 !bg-gray-600 text-white align-right"
          >
            Run Databricks Job
          </Button>
        </div>
      </Show>
      <UserManagement data={users} />
    </div>
  );
}
