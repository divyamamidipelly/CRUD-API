import type { Project, ProjectInput } from "./types";

const API_URL = "http://127.0.0.1:8000/projects";

// GET - Fetch all projects
export async function getProjects(): Promise<Project[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to fetch projects");
  }

  return response.json();
}

// POST - Create project
export async function createProject(
  project: ProjectInput
): Promise<Project> {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(project),
  });

  if (!response.ok) {
    throw new Error("Unable to create project");
  }

  return response.json();
}

// PUT - Update project
export async function updateProject(
  id: number,
  project: ProjectInput
): Promise<Project> {
  const response = await fetch(${API_URL}/${id}, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(project),
  });

  if (!response.ok) {
    throw new Error("Unable to update project");
  }

  return response.json();
}

// DELETE - Remove project
export async function deleteProject(id: number): Promise<void> {
  const response = await fetch(${API_URL}/${id}, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Unable to delete project");
  }
}
