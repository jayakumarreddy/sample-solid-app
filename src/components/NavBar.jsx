const NavBar = () => {
  return (
    <nav class="w-full bg-gray-800 text-white border-b border-gray-600 shadow-md">
      <div class="max-w-7xl mx-auto px-4 py-5 flex items-center justify-between">
        <h1 class="text-lg font-semibold">Modern Data Platform</h1>
        <ul class="flex space-x-4">
          <li class="hover:underline cursor-pointer">Shamyuktha</li>
          <li class="hover:underline cursor-pointer">Logout</li>
        </ul>
      </div>
    </nav>
  );
};

export default NavBar;
