from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.candidate_schema import CandidateCreate, CandidateUpdate, CandidateResponse
from app.crud import candidate_crud
from app.database import SessionLocal

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=list[CandidateResponse])
def read_candidates(db: Session = Depends(get_db)):
    return candidate_crud.get_all_candidates(db)

@router.get("/{candidate_id}", response_model=CandidateResponse)
def read_candidate(candidate_id: str, db: Session = Depends(get_db)):
    candidate = candidate_crud.get_candidate_by_id(db, candidate_id)
    if candidate is None:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return candidate

@router.post("/", response_model=CandidateResponse)
def create_candidate(candidate: CandidateCreate, db: Session = Depends(get_db)):
    return candidate_crud.create_candidate(db, candidate)


@router.put("/{candidate_id}", response_model=CandidateResponse)
def update_candidate(candidate_id: str, candidate: CandidateUpdate, db: Session = Depends(get_db)):
    updated = candidate_crud.update_candidate(db, candidate_id, candidate)
    if updated is None:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return updated

@router.delete("/{candidate_id}", response_model=CandidateResponse)
def delete_candidate(candidate_id: str, db: Session = Depends(get_db)):
    deleted = candidate_crud.delete_candidate(db, candidate_id)
    if deleted is None:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return deleted
