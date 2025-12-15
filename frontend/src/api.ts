import { Project } from "./types";

export async function fetchProjects(): Promise<Project[]> {
  const res = await fetch("http://localhost:3001/projects");

  if (!res.ok) {
    throw new Error("Failed to fetch projects");
  }

  return res.json();
}

export async function toggleFavourite(id: string): Promise<Project> {
  const res = await fetch(`http://localhost:3001/projects/${id}/favourite`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error("Failed to update favourite");
  }

  return res.json();
}
