import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import type { Project, ProjectInput } from "./types";

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from "./api";

import "./App.css";

function App() {
  const [projects, setProjects] = useState<Project[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editId, setEditId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch projects when component loads
  useEffect(() => {
    loadProjects();
  }, []);

  // Get projects from FastAPI
  const loadProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProjects();
      setProjects(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Clear form
  const resetForm = () => {
    setName("");
    setDescription("");
    setEditId(null);
  };

  // Create or update project
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const project: ProjectInput = {
      name: name.trim(),
      description: description.trim(),
    };

    try {
      setSaving(true);
      setError("");

      if (editId !== null) {
        await updateProject(editId, project);
      } else {
        await createProject(project);
      }

      resetForm();
      await loadProjects();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Operation failed"
      );
    } finally {
      setSaving(false);
    }
  };

  // Edit project
  const handleEdit = (project: Project) => {
    setName(project.name);
    setDescription(project.description);
    setEditId(project.id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete project
  const handleDelete = async (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteProject(id);

      if (editId === id) {
        resetForm();
      }

      await loadProjects();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Delete failed"
      );
    }
  };

  return (
    <div className="app-container">

      <header className="header">
        <h1>Project Management System</h1>
        <p>Manage your projects easily using CRUD operations</p>
      </header>

      <main>

        <section className="form-section">

          <h2>
            {editId !== null ? "Edit Project" : "Add New Project"}
          </h2>

          <form onSubmit={handleSubmit}>

            <label>Project Name</label>

            <input
              type="text"
              placeholder="Enter project name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={150}
              required
            />

            <label>Project Description</label>

            <textarea
              placeholder="Enter project description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              maxLength={500}
              required
            />

            <div className="form-buttons">

              <button
                type="submit"
                disabled={saving || !name.trim() || !description.trim()}
              >
                {saving
                  ? "Please wait..."
                  : editId !== null
                    ? "Update Project"
                    : "Add Project"}
              </button>

              {editId !== null && (
                <button
                  type="button"
                  className="cancel-button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </section>

        {error && (
          <div className="error-message">
            {error}
            <button onClick={loadProjects}>Retry</button>
          </div>
        )}

        <section className="projects-section">

          <h2>Project List</h2>

          {loading ? (
            <p>Loading projects...</p>
          ) : projects.length === 0 ? (
            <p className="empty-message">
              No projects available. Add your first project!
            </p>
          ) : (

            <div className="project-list">

              {projects.map((project) => (

                <div className="project-card" key={project.id}>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="card-buttons">

                    <button
                      className="edit-button"
                      onClick={() => handleEdit(project)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-button"
                      onClick={() => handleDelete(project.id)}
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

      <footer>
        <p>Built with React, TypeScript, FastAPI and SQLite</p>
      </footer>

    </div>
  );
}

export default App;
