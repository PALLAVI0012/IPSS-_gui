from pydantic import BaseModel, EmailStr
from typing import List, Optional
import uuid


class CandidateBase(BaseModel):
    name: str
    departmentApplied: str
    city: str
    age: int
    highestEducationQualification: str
    currentProfession: str
    jobLevelApplied: str
    technicalTestScore: str
    skills: List[str]
    yearsOfWorkExperience: int
    attemptsGiven: int
    email: EmailStr
    phone: str
    workEducationAndSkillDescription: str

# For Create API
class CandidateCreate(CandidateBase):
    id: Optional[str] = None

# For Update API
class CandidateUpdate(CandidateBase):
    pass  # All fields are optional if needed

# For Response Model
class CandidateResponse(CandidateBase):
    id: str

    class Config:
        orm_mode = True
