import { Show } from "solid-js";
import NavBar from "./NavBar";
import SideBar from "./SideBar";
import { useAdmin } from "../context/AdminContext";

const Layout = (props) => {
  const { isAdmin, isLoading, error, isReady } = useAdmin();

  return (
    <div class="min-h-screen flex flex-col">
      {/* Show loading state while checking admin status */}
      <Show when={isLoading()}>
        <div class="min-h-screen flex items-center justify-center bg-gray-50">
          <div class="text-center">
            <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <h2 class="text-xl font-semibold text-gray-700 mb-2">Loading...</h2>
          </div>
        </div>
      </Show>

      {/* Show error state if admin check fails */}
      <Show when={error()}>
        <div class="min-h-screen flex items-center justify-center bg-gray-50">
          <div class="text-center max-w-md">
            <div class="bg-red-100 rounded-full p-3 mx-auto mb-4 w-fit">
              <svg
                class="w-8 h-8 text-red-600"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clip-rule="evenodd"
                />
              </svg>
            </div>
            <h2 class="text-xl font-semibold text-gray-700 mb-2">
              Access Denied
            </h2>
            <p class="text-gray-500 mb-4">Unable to verify admin status.</p>
            <button
              onClick={() => window.location.reload()}
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </Show>

      {/* Show app layout only when admin check is successful */}
      <Show when={isReady()}>
        {/* Top NavBar */}
        <NavBar />

        {/* Main content with sidebar */}
        <div class="flex flex-1 overflow-hidden">
          <SideBar />
          <main class="flex-1 p-4 bg-gray-50 overflow-auto min-w-0">
            <div class="flex justify-between items-center mb-4">
              <h1 class="text-2xl font-bold">AiBi Dashboard Management</h1>

              {/* Admin Status Indicator */}
              <div class="flex items-center gap-2">
                <span
                  class={`px-2 py-1 rounded-full text-xs font-medium ${
                    isAdmin()
                      ? "bg-green-100 text-green-800"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {isAdmin() ? "Admin" : "User"}
                </span>
              </div>
            </div>

            {props.children}
          </main>
        </div>
      </Show>
    </div>
  );
};

export default Layout;
