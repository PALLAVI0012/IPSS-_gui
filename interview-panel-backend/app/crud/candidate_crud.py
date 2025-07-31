from sqlalchemy.orm import Session
from app.models.candidate_model import Candidate
from app.schemas.candidate_schema import CandidateCreate, CandidateUpdate
import uuid

def get_all_candidates(db: Session):
    return db.query(Candidate).all()

def get_candidate_by_id(db: Session, candidate_id: str):
    return db.query(Candidate).filter(Candidate.id == candidate_id).first()

def create_candidate(db: Session, candidate: CandidateCreate):
    db_candidate = Candidate(
        id=str(uuid.uuid4()),
        name=candidate.name,
        departmentApplied=candidate.departmentApplied,
        city=candidate.city,
        age=candidate.age,
        highestEducationQualification=candidate.highestEducationQualification,
        currentProfession=candidate.currentProfession,
        jobLevelApplied=candidate.jobLevelApplied,
        technicalTestScore=candidate.technicalTestScore,
        skills=",".join(candidate.skills),
        yearsOfWorkExperience=candidate.yearsOfWorkExperience,
        attemptsGiven=candidate.attemptsGiven,
        email=candidate.email,
        phone=candidate.phone,
        workEducationAndSkillDescription=candidate.workEducationAndSkillDescription
    )
    db.add(db_candidate)
    db.commit()
    db.refresh(db_candidate)
    return db_candidate

def update_candidate(db: Session, candidate_id: str, candidate: CandidateUpdate):
    db_candidate = get_candidate_by_id(db, candidate_id)
    if not db_candidate:
        return None
    for key, value in candidate.dict().items():
        if key == "skills":
            setattr(db_candidate, key, ",".join(value))
        else:
            setattr(db_candidate, key, value)
    db.commit()
    db.refresh(db_candidate)
    return db_candidate

def delete_candidate(db: Session, candidate_id: str):
    db_candidate = get_candidate_by_id(db, candidate_id)
    if not db_candidate:
        return None
    db.delete(db_candidate)
    db.commit()
    return db_candidate
