from pydantic import BaseModel, Field
from typing import List

class CandidateBase(BaseModel):
    name: str
    departmentApplied: str = Field(..., alias="department_applied")
    city: str
    age: int
    highestEducationQualification: str = Field(..., alias="highest_education_qualification")
    currentProfession: str = Field(..., alias="current_profession")
    jobLevelApplied: str = Field(..., alias="job_level_applied")
    technicalTestScore: float = Field(..., alias="technical_test_score")  # changed to float to match DB type
    skills: List[str]
    yearsOfWorkExperience: int = Field(..., alias="years_of_work_experience")
    attemptsGiven: int = Field(..., alias="attempts_given")
    email: str
    phone: str
    workEducationAndSkillDescription: str = Field(..., alias="work_education_and_skill_description")

    class Config:
        from_attributes = True  
        populate_by_name = True  

class CandidateCreate(CandidateBase): pass
class CandidateUpdate(CandidateBase): pass

class CandidateOut(CandidateBase):
    id: str

    class Config:
        from_attributes = True
        populate_by_name = True
