import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000", // backend origin (port 5000)
  withCredentials: true, // send/receive httpOnly refresh cookie
});

// avoid adding Authorization or other custom headers globally to reduce unnecessary preflight
export function setAuthToken(token: string | null) {
  if (token) {
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common["Authorization"];
  }
}

// optional: helper to override baseURL at runtime (useful in dev)
export function setApiBaseUrl(url: string) {
  api.defaults.baseURL = url;
}

export default api;
