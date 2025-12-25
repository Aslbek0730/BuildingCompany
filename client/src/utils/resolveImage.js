const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

export const resolveImageUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_URL.replace("/api", "")}${path}`;
};
