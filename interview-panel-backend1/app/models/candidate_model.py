from sqlalchemy import Column, String, Integer ,Float
from sqlalchemy.dialects.sqlite import JSON
import uuid
from app.database import Base

class Candidate(Base):
    __tablename__ = "candidates"

    uuid = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    id = Column(String, unique=True, index=True)
    name = Column(String)
    department_applied = Column(String)
    city = Column(String)
    age = Column(Integer)
    highest_education_qualification = Column(String)
    current_profession = Column(String)
    job_level_applied = Column(String)
    technical_test_score = Column(Float)
    skills = Column(JSON)
    years_of_work_experience = Column(Integer)
    attempts_given = Column(Integer)
    email = Column(String)
    phone = Column(String)
    work_education_and_skill_description = Column(String)
