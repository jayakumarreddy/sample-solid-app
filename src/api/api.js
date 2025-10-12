import axios from "axios";
import { mockUserManagementData } from "../mockData/userManagementData";
import { mockDashboardData } from "../mockData/dashboardData";

// Common function to format data for table
export function formatDataForTable({ result, manifest }) {
  if (!result || !manifest || !manifest.schema || !manifest.schema.columns)
    return [];
  const columns = manifest.schema.columns;
  const dataArray = result.data_array || [];

  return dataArray.map((row) => {
    const obj = {};
    columns.forEach((col, idx) => {
      // If value is 'None' or null, treat as empty string
      let value = row[idx];
      // if (value === 'None' || value === null) value = '';
      obj[col.name] = value;
    });
    return obj;
  });
}

// Create axios instance with default config
const api = axios.create({
  baseURL: "https://api.example.com",
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchCrtDashboardData = async () => {
  try {
    // const response = await api.get("/crt-dashboard");
    // return response.data;
    const formattedData = formatDataForTable(mockDashboardData || {});
    console.log("Formatted Dashboard Data:", formattedData);
    return formattedData;
  } catch (error) {
    console.error("Error fetching CRT dashboard:", error);
    throw error;
  }
};

export const fetchPrdDashboardData = async () => {
  try {
    // const response = await api.get("/prd-dashboard");
    // return response.data;
    const formattedData = formatDataForTable(mockDashboardData || {});
    return formattedData;
  } catch (error) {
    console.error("Error fetching PRD dashboard:", error);
    throw error;
  }
};

export const fetchCrtUserManagementData = async () => {
  try {
    // const response = await api.get("/crt-user-management");

    // return response.data;
    const formattedData = formatDataForTable(mockUserManagementData || {});
    console.log("Formatted User Management Data:", formattedData);
    return formattedData;
  } catch (error) {
    console.error("Error fetching CRT user management data:", error);
    throw error;
  }
};

export const fetchPrdUserManagementData = async () => {
  try {
    // const response = await api.get("/prd-user-management");
    // return response.data;
    const formattedData = formatDataForTable(mockUserManagementData || {});
    return formattedData;
  } catch (error) {
    console.error("Error fetching PRD user management data:", error);
    throw error;
  }
};

export const submitUserManagementForm = async (formData) => {
  // Simulate API call
  try {
    console.log("User Management Form Submitted:", formData);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 500));
    return { success: true };
  } catch (error) {
    console.error("Error submitting user management form:", error);
    throw error;
  }
};

export const checkIsAdmin = async () => {
  try {
    console.log("Checking admin status...");
    // Simulate 2 second network delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // 10% chance of error for testing error state
    if (Math.random() < 0.1) {
      throw new Error("Failed to check admin status");
    }

    // Random 50/50 chance for admin status
    const isAdmin = Math.random() < 0.5;
    console.log("Admin status:", isAdmin);

    return { isAdmin };
  } catch (error) {
    console.error("Error checking admin status:", error);
    throw error;
  }
};
