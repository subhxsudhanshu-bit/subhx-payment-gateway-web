import axios from "axios";

const getAuthToken = () => {
  try {
    const token = localStorage.getItem("token");
    return token || "";
  } catch (error) {
    console.error("Error reading token from cookies:", error);
    return "";
  }
};

export const postAPI = async (
  url: string,
  data: any = {},
  withAuth: boolean = false,
  customHeaders: any = {}
) => {
  try {
    const token = getAuthToken();

    let headers: any = { ...customHeaders };

    // Detect if data is FormData — do NOT set Content-Type manually
    const isFormData = typeof FormData !== "undefined" && data instanceof FormData;

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    if (withAuth && token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await axios.post(url, data, { headers });
    return response?.data;
  } catch (error: any) {
    return (
      error?.response?.data || { success: false, message: "Network error" }
    );
  }
};

export const putAPI = async (url: string, data: any, customHeaders: any) => {
  try {
    const token = getAuthToken();

    let headers: any = { ...customHeaders };

    const isFormData = typeof FormData !== "undefined" && data instanceof FormData;

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await axios.put(url, data, { headers });
    return response?.data;
  } catch (error: any) {
    return error?.response || { success: false, message: "Network error" };
  }
};

export const deleteAPI = async (url: string, customHeaders: any) => {
  try {
    const token = getAuthToken(); // Get decrypted token
    let headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    if (customHeaders && Object.keys(customHeaders).length > 0) {
      headers = { ...headers, ...customHeaders };
    }
    const response = await axios.delete(url, { headers });
    return response;
  } catch (error: any) {
    return error?.response;
  }
};

export const getAPI = async (url: string, data: any) => {
  try {
    const token = getAuthToken(); // Get decrypted token
    const response = await axios.get(url, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    return response?.data;
  } catch (error: any) {
    return error?.response || error;
  }
};


export const patchApi = async (url: string, data: any, customHeaders: any={}) => {
  try {
    const token = getAuthToken();

    let headers: any = { ...customHeaders };

    const isFormData = typeof FormData !== "undefined" && data instanceof FormData;

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await axios.patch(url, data, { headers });
    return response?.data;
  } catch (error: any) {
    return error?.response || { success: false, message: "Network error" };
  }
};
