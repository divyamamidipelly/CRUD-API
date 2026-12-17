from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, engine, get_db
from models import Project
from schemas import ProjectCreate, ProjectResponse

# Create database tables
Base.metadata.create_all(bind=engine)

# Initialize FastAPI
app = FastAPI(
    title="Project Management API",
    description="REST API for managing projects",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def home():
    return {
        "message": "Project Management API is running"
    }


# READ - Get all projects
@app.get("/projects", response_model=list[ProjectResponse])
def get_projects(db: Session = Depends(get_db)):
    return db.query(Project).order_by(Project.id.desc()).all()


# CREATE - Add a new project
@app.post(
    "/projects",
    response_model=ProjectResponse,
    status_code=201
)
def create_project(
    project: ProjectCreate,
    db: Session = Depends(get_db)
):
    new_project = Project(
        name=project.name.strip(),
        description=project.description.strip()
    )

    if not new_project.name or not new_project.description:
        raise HTTPException(
            status_code=422,
            detail="Name and description cannot be empty"
        )

    db.add(new_project)
    db.commit()
    db.refresh(new_project)

    return new_project


# UPDATE - Update an existing project
@app.put(
    "/projects/{project_id}",
    response_model=ProjectResponse
)
def update_project(
    project_id: int,
    project: ProjectCreate,
    db: Session = Depends(get_db)
):
    existing_project = db.query(Project).filter(
        Project.id == project_id
    ).first()

    if not existing_project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    existing_project.name = project.name.strip()
    existing_project.description = project.description.strip()

    if not existing_project.name or not existing_project.description:
        raise HTTPException(
            status_code=422,
            detail="Name and description cannot be empty"
        )

    db.commit()
    db.refresh(existing_project)

    return existing_project


# DELETE - Delete a project
@app.delete("/projects/{project_id}")
def delete_project(
    project_id: int,
    db: Session = Depends(get_db)
):
    existing_project = db.query(Project).filter(
        Project.id == project_id
    ).first()

    if not existing_project:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    db.delete(existing_project)
    db.commit()

    return {
        "message": "Project deleted successfully"
    }
