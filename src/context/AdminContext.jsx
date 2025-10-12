import { createContext, useContext, createResource } from "solid-js";
import { checkIsAdmin } from "../api/api";

// Create the context
const AdminContext = createContext();

// Admin Provider Component
export const AdminProvider = (props) => {
  // Create resource for admin status with automatic loading/error handling
  const [adminResource] = createResource(async () => {
    const result = await checkIsAdmin();
    return result.isAdmin;
  });

  // Derived signals for easier access
  const isAdmin = () => adminResource();
  const isLoading = () => adminResource.loading;
  const error = () => adminResource.error;
  const isReady = () =>
    !adminResource.loading &&
    !adminResource.error &&
    adminResource() !== undefined;

  const contextValue = {
    isAdmin,
    isLoading,
    error,
    isReady,
  };

  return (
    <AdminContext.Provider value={contextValue}>
      {props.children}
    </AdminContext.Provider>
  );
};

// Hook to use admin context
export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};
