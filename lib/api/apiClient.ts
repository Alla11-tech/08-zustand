import axios from "axios";

const token = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

if (!token) {
  console.warn("NEXT_PUBLIC_NOTEHUB_TOKEN is not set");
}

export const apiClient = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
});

apiClient.interceptors.request.use((config) => {
  config.headers = config.headers ?? {};
  config.headers.Authorization = `Bearer ${token ?? ""}`;
  return config;
});