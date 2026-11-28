const USE_LOCAL_JSON = true;
const DATA_BASE = new URL("../../data/", import.meta.url);
const API_BASE_URL = ""; // Configure your REST API base URL here when available.

async function request(path) {
  if (USE_LOCAL_JSON) {
    const response = await fetch(new URL(path, DATA_BASE));
    if (!response.ok) throw new Error(`Could not load local data: ${path}`);
    return response.json();
  }
  const response = await fetch(`${API_BASE_URL}${path}`, { headers: { Accept: "application/json" } });
  if (!response.ok) throw new Error(`API request failed: ${response.status}`);
  return response.json();
}
export const api = { get: request };
