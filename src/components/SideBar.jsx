const SideBar = () => {
  return (
    <aside class="min-w-64 w-64 flex-shrink-0 bg-gray-800 text-white border-r border-gray-600 p-4">
      <ul class="space-y-2">
        <li>
          <a
            href="/crtdashboard"
            class="p-2 rounded hover:bg-gray-600 cursor-pointer block"
          >
            Crt Dashboard
          </a>
        </li>
        <li>
          <a
            href="/crtusermanagement"
            class="p-2 rounded hover:bg-gray-600 cursor-pointer block"
          >
            Crt User Management
          </a>
        </li>
        <li>
          <a
            href="/prddashboard"
            class="p-2 rounded hover:bg-gray-600 cursor-pointer block"
          >
            Prd Dashboard
          </a>
        </li>
        <li>
          <a
            href="/prdusermanagement"
            class="p-2 rounded hover:bg-gray-600 cursor-pointer block"
          >
            Prd User Management
          </a>
        </li>
      </ul>
    </aside>
  );
};

export default SideBar;
