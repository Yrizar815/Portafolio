import { api } from "./api.js";

export async function getProjects() {
  const data = await api.get("projects.json");
  if (Array.isArray(data)) return data;
  return data?.projects ?? [];
}

export async function getProjectById(id) {
  return (await getProjects()).find(project => project.id === id) ?? null;
}

export async function getFeaturedProjects() {
  return (await getProjects()).filter(project => project.featured);
}