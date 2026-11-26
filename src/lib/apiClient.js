const BASE_URL = import.meta.env.VITE_API_URL;

const apiClient = async (endpoint, options = {}) => {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });

  const data = await res.json();

  if (!res.ok || !data.success) {
    throw new Error(data.message || "Request Failed");
  }

  return options.fullResponse ? data : data.data;
};

export default apiClient;
