import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  createSolidTable,
  getPaginationRowModel,
  getFilteredRowModel,
} from "@tanstack/solid-table";
import { createSignal, For, Show } from "solid-js";
import { debounce } from "@solid-primitives/scheduled";

function Table(props) {
  //   const [data, setData] = createSignal(props.data);
  const [sorting, setSorting] = createSignal([]);
  const [globalFilter, setGlobalFilter] = createSignal("");
  const [pageIndex, setPageIndex] = createSignal(0);
  const [pageSize, setPageSize] = createSignal(10);

  const debounceSetGlobalFilter = debounce(
    (value) => setGlobalFilter(value),
    500
  );

  const table = createSolidTable({
    get data() {
      return props.data;
    },
    columns: props.columns,
    state: {
      get sorting() {
        return sorting();
      },
      get pagination() {
        return {
          pageIndex: pageIndex(),
          pageSize: pageSize(),
        };
      },
      get globalFilter() {
        return globalFilter();
      },
    },
    onPaginationChange: (updater) => {
      if (typeof updater === "function") {
        const newState = updater({
          pageIndex: pageIndex(),
          pageSize: pageSize(),
        });
        setPageIndex(newState.pageIndex);
        setPageSize(newState.pageSize);
      } else {
        setPageIndex(updater.pageIndex);
        setPageSize(updater.pageSize);
      }
    },
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    debugTable: true,
  });

  return (
    <div class="p-4 bg-white rounded-lg shadow">
      <div class="pb-4">
        <input
          class="px-3 py-2 border border-gray-300 rounded-md w-full max-w-xs shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
          value={globalFilter() ?? ""}
          onInput={(e) => debounceSetGlobalFilter(e.currentTarget.value)}
          placeholder="Search..."
        />
      </div>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <For each={table.getHeaderGroups()}>
              {(headerGroup) => (
                <tr>
                  <For each={headerGroup.headers}>
                    {(header) => (
                      <th colSpan={header.colSpan} class="px-6 py-3 text-left">
                        <Show when={!header.isPlaceholder}>
                          <div
                            class={
                              header.column.getCanSort()
                                ? "flex items-center space-x-2 text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-900"
                                : "flex items-center space-x-2 text-xs font-medium text-gray-500 uppercase tracking-wider"
                            }
                            onClick={header.column.getToggleSortingHandler()}
                          >
                            <span>
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                            </span>
                            <span class="text-gray-400">
                              {{
                                asc: " 🔼",
                                desc: " 🔽",
                              }[header.column.getIsSorted()] ?? null}
                            </span>
                          </div>
                        </Show>
                      </th>
                    )}
                  </For>
                </tr>
              )}
            </For>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <Show
              when={table.getRowModel().rows.length > 0}
              fallback={
                <tr>
                  <td
                    colSpan={table.getAllColumns().length}
                    class="px-6 py-8 whitespace-nowrap text-sm text-gray-500 text-center"
                  >
                    <div class="flex flex-col items-center justify-center">
                      <svg
                        class="w-12 h-12 text-gray-300 mb-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <span class="text-base">No data available</span>
                    </div>
                  </td>
                </tr>
              }
            >
              <For each={table.getRowModel().rows}>
                {(row) => (
                  <tr class="hover:bg-gray-50 transition-colors duration-200">
                    <For each={row.getVisibleCells()}>
                      {(cell) => (
                        <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      )}
                    </For>
                  </tr>
                )}
              </For>
            </Show>
          </tbody>
        </table>
      </div>

      <div class="py-3 flex items-center justify-between border-t border-gray-200">
        <div class="flex-1 flex justify-between sm:hidden">
          <button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            class="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            class="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
        <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
          <div class="flex gap-x-2 items-center">
            <span class="text-sm text-gray-700">
              Showing{" "}
              <span class="font-medium">
                {table.getState().pagination.pageSize *
                  table.getState().pagination.pageIndex +
                  1}
              </span>{" "}
              to{" "}
              <span class="font-medium">
                {Math.min(
                  table.getState().pagination.pageSize *
                    (table.getState().pagination.pageIndex + 1),
                  table.getFilteredRowModel().rows.length
                )}
              </span>{" "}
              of{" "}
              <span class="font-medium">
                {table.getFilteredRowModel().rows.length}
              </span>{" "}
              results
            </span>
          </div>
          <div class="flex gap-x-2 items-center">
            <nav
              class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px"
              aria-label="Pagination"
            >
              <button
                class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Previous
              </button>

              {[...Array(table.getPageCount())].map((_, i) => (
                <button
                  class={`relative inline-flex items-center px-4 py-2 border ${
                    pageIndex() === i
                      ? "z-10 bg-blue-50 border-blue-500 text-blue-600"
                      : "border-gray-300 bg-white text-gray-500 hover:bg-gray-50"
                  } text-sm font-medium`}
                  onClick={() => table.setPageIndex(i)}
                >
                  {i + 1}
                </button>
              ))}

              <button
                class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Next
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Table;
