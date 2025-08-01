
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.schemas.constitution_schema import ConstitutionCreate, ConstitutionOut, ConstitutionUpdate
from app.crud import constitution_crud
from app.database import get_db


router = APIRouter(prefix="/api/constitutions", tags=["Constitution"])


@router.get("/", response_model=List[ConstitutionOut])
def get_constitutions(db: Session = Depends(get_db)):
    return constitution_crud.get_all_constitutions(db)

@router.post("/", response_model=ConstitutionOut)
def create_constitution(constitution: ConstitutionCreate, db: Session = Depends(get_db)):
    return constitution_crud.create_constitution(db, constitution)

@router.put("/{constitution_id}", response_model=ConstitutionOut)
def update_constitution(constitution_id: str, constitution: ConstitutionUpdate, db: Session = Depends(get_db)):
    updated = constitution_crud.update_constitution(db, constitution_id, constitution)
    if not updated:
        raise HTTPException(status_code=404, detail="Constitution rule not found")
    return updated

@router.delete("/{constitution_id}")
def delete_constitution(constitution_id: str, db: Session = Depends(get_db)):
    deleted = constitution_crud.delete_constitution(db, constitution_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Constitution rule not found")
    return {"detail": "Deleted successfully"}
