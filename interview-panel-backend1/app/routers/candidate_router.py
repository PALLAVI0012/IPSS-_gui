from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import SessionLocal, engine
from app.models import candidate_model
from app.schemas import candidate_schema
from app.crud import candidate_crud
from typing import List

candidate_model.Base.metadata.create_all(bind=engine)
router = APIRouter(prefix="/api/candidates", tags=["Candidates"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[candidate_schema.CandidateOut])
def get_all(db: Session = Depends(get_db)):
    candidates = candidate_crud.get_all(db)
    
    return [candidate_schema.CandidateOut.model_validate(c) for c in candidates]

@router.get("/{candidate_id}", response_model=candidate_schema.CandidateOut)
def get_by_id(candidate_id: str, db: Session = Depends(get_db)):
    candidate = candidate_crud.get_by_id(db, candidate_id)
    if not candidate:
        raise HTTPException(status_code=404, detail="Candidate not found")
    return candidate


@router.post("/", response_model=candidate_schema.CandidateOut)
def create(data: candidate_schema.CandidateCreate, db: Session = Depends(get_db)):
    candidate = candidate_crud.create(db, data)
    return candidate_schema.CandidateOut.model_validate(candidate)

@router.put("/{uuid}", response_model=candidate_schema.CandidateOut)
def update(uuid: str, data: candidate_schema.CandidateUpdate, db: Session = Depends(get_db)):
    candidate = candidate_crud.update(db, uuid, data)
    return candidate_schema.CandidateOut.model_validate(candidate)

@router.delete("/{uuid}")
def delete(uuid: str, db: Session = Depends(get_db)):
    candidate_crud.delete(db, uuid)
    return {"detail": "Deleted"}
