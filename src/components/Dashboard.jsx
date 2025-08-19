import { createMemo, Show } from "solid-js";
import Table from "../components/Table";

export default function Dashboard({ data }) {
  const columns = createMemo(() => [
    {
      accessorKey: "dashboard_id",
      header: "Dashboard ID",
      enableSorting: true,
      sortingFn: "alphanumeric",
    },
    {
      accessorKey: "dashboard_name",
      header: "Dashboard Name",
      enableSorting: true,
    },
    {
      accessorKey: "dashboard_url",
      header: "URL",
      cell: (props) => (
        <a
          href={props.getValue()}
          target="_blank"
          rel="noopener noreferrer"
          class="text-blue-600 hover:underline"
        >
          {props.getValue()}
        </a>
      ),
    },
    {
      accessorKey: "taxonomy",
      header: "Taxonomy",
    },
    {
      accessorKey: "description",
      header: "Description",
      cell: (props) => props.getValue() || "N/A",
    },
    {
      accessorKey: "created_time",
      header: "Created Date",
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
            Error loading dashboards. Please try again later.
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
