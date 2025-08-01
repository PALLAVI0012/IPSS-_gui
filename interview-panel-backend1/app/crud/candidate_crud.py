from sqlalchemy.orm import Session
from app.models.candidate_model import Candidate
from app.schemas.candidate_schema import CandidateCreate, CandidateUpdate
import re

def generate_id(db: Session):
    last = db.query(Candidate).order_by(Candidate.id.desc()).first()
    if last and last.id:
        match = re.search(r"C(\d+)", last.id)
        if match:
            num = int(match.group(1)) + 1
        else:
            num = 101
    else:
        num = 101
    return f"C{num}"

def get_all(db: Session):
    return db.query(Candidate).all()

def get_by_id(db: Session, candidate_id: str):
    return db.query(Candidate).filter(Candidate.id == candidate_id).first()

def create(db: Session, data: CandidateCreate):
    candidate = Candidate(
        id=generate_id(db),
        name=data.name,
        department_applied=data.departmentApplied,
        city=data.city,
        age=data.age,
        highest_education_qualification=data.highestEducationQualification,
        current_profession=data.currentProfession,
        job_level_applied=data.jobLevelApplied,
        technical_test_score=data.technicalTestScore,
        skills=data.skills,
        years_of_work_experience=data.yearsOfWorkExperience,
        attempts_given=data.attemptsGiven,
        email=data.email,
        phone=data.phone,
        work_education_and_skill_description=data.workEducationAndSkillDescription
    )
    db.add(candidate)
    db.commit()
    db.refresh(candidate)
    return candidate

def update(db: Session, candidate_id: str, data: CandidateUpdate):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if not candidate:
        return None
    candidate.name = data.name
    candidate.department_applied = data.departmentApplied
    candidate.city = data.city
    candidate.age = data.age
    candidate.highest_education_qualification = data.highestEducationQualification
    candidate.current_profession = data.currentProfession
    candidate.job_level_applied = data.jobLevelApplied
    candidate.technical_test_score = data.technicalTestScore
    candidate.skills = data.skills
    candidate.years_of_work_experience = data.yearsOfWorkExperience
    candidate.attempts_given = data.attemptsGiven
    candidate.email = data.email
    candidate.phone = data.phone
    candidate.work_education_and_skill_description = data.workEducationAndSkillDescription
    db.commit()
    db.refresh(candidate)
    return candidate

def delete(db: Session, candidate_id: str):
    candidate = db.query(Candidate).filter(Candidate.id == candidate_id).first()
    if candidate:
        db.delete(candidate)
        db.commit()
