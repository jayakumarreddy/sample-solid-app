import { createMemo, Show } from "solid-js";
import Table from "./Table";

export default function UserManagement({ data }) {
  const columns = createMemo(() => [
    {
      accessorKey: "dashboard_id",
      header: "Dashboard ID",
      enableSorting: true,
      sortingFn: "alphanumeric",
    },
    {
      accessorKey: "ad_group",
      header: "AD Group/User",
      enableSorting: true,
    },
    {
      accessorKey: "privilege",
      header: "Privilege",
      cell: (props) => (
        <span
          class={`px-2 py-1 rounded text-sm font-medium ${
            props.getValue() === "CAN_MANAGE"
              ? "bg-green-100 text-green-800"
              : props.getValue() === "CAN_VIEW"
              ? "bg-blue-100 text-blue-800"
              : props.getValue() === "CAN_RUN"
              ? "bg-yellow-100 text-yellow-800"
              : "bg-red-100 text-gray-800"
          }`}
        >
          {props.getValue() || "NO_ACCESS"}
        </span>
      ),
    },
    {
      accessorKey: "processed_at",
      header: "Processed At",
      cell: (props) =>
        props.getValue() ? new Date(props.getValue()).toLocaleString() : "N/A",
    },
  ]);

  return (
    <Show
      when={!data.loading}
      fallback={
        <div class="flex items-center justify-center h-64">
          <div class="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      }
    >
      <Show
        when={!data.error}
        fallback={
          <div class="text-red-500 p-4 rounded-lg bg-red-50 border border-red-200">
            Error loading user management data. Please try again later.
          </div>
        }
      >
        <Show
          when={Array.isArray(data()) && data().length > 0}
          fallback={
            <div class="flex items-center justify-center h-64 text-gray-500">
              No data available
            </div>
          }
        >
          <Table data={data()} columns={columns()} />
        </Show>
      </Show>
    </Show>
  );
}
