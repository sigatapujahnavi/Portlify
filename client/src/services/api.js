//Portlify/client/src/services/api.js
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const request = async (method, endpoint, body = null, options = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    ...(body instanceof FormData
      ? {}
      : { "Content-Type": "application/json" }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    method,
    headers,
    ...(body !== null && {
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const get = (endpoint, options) =>
  request("GET", endpoint, null, options);

export const post = (endpoint, body, options) =>
  request("POST", endpoint, body, options);

export const put = (endpoint, body, options) =>
  request("PUT", endpoint, body, options);

export const patch = (endpoint, body, options) =>
  request("PATCH", endpoint, body, options);

export const remove = (endpoint, options) =>
  request("DELETE", endpoint, null, options);



export const getBlob = async (endpoint) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: "GET",
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Download failed");
  }

  return {
    blob: await response.blob(),
    contentDisposition: response.headers.get("Content-Disposition"),
  };
};
