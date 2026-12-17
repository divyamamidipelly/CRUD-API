from pydantic import BaseModel, ConfigDict, Field


class ProjectCreate(BaseModel):
    name: str = Field(min_length=1, max_length=150)
    description: str = Field(min_length=1, max_length=500)


class ProjectResponse(ProjectCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)
