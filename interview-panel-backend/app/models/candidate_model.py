
from sqlalchemy import Column, String, Integer
from app.database import Base

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    departmentApplied = Column(String)
    city = Column(String)
    age = Column(Integer)
    highestEducationQualification = Column(String)
    currentProfession = Column(String)
    jobLevelApplied = Column(String)
    technicalTestScore = Column(String)
    skills = Column(String)
    yearsOfWorkExperience = Column(Integer)
    attemptsGiven = Column(Integer)
    email = Column(String)
    phone = Column(String)
    workEducationAndSkillDescription = Column(String)
