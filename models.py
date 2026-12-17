from sqlalchemy import Column, Integer, String
from database import Base


class Project(Base):
    _tablename_ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(150), nullable=False)
    description = Column(String(500), nullable=False)
