import NavBar from "./NavBar";
import SideBar from "./SideBar";

const Layout = (props) => {
  return (
    <div class="min-h-screen flex flex-col">
      {/* Top NavBar */}
      <NavBar />

      {/* Main content with sidebar */}
      <div class="flex flex-1 overflow-hidden">
        <SideBar />
        <main class="flex-1 p-4 bg-gray-50 overflow-auto min-w-0">
          <h1 class="text-2xl font-bold mb-4 text-center">
            AiBi Dashboard Management
          </h1>
          {props.children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
