from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.constitution_schema import (
    ConstitutionCreate, ConstitutionUpdate, ConstitutionOut
)
from app.crud.constitution_crud import (
    get_all_rules, get_rule_by_id, create_rule, update_rule, delete_rule
)
from app.database import get_db

router = APIRouter(prefix="/api/constitution", tags=["Constitution"])

@router.get("/", response_model=list[ConstitutionOut])
def read_all_rules(db: Session = Depends(get_db)):
    return get_all_rules(db)

@router.get("/{rule_id}", response_model=ConstitutionOut)
def read_rule(rule_id: str, db: Session = Depends(get_db)):
    rule = get_rule_by_id(db, rule_id)
    if not rule:
        raise HTTPException(status_code=404, detail="Rule not found")
    return rule

@router.post("/", response_model=ConstitutionOut)
def create_new_rule(rule: ConstitutionCreate, db: Session = Depends(get_db)):
    return create_rule(db, rule)

@router.put("/{rule_id}", response_model=ConstitutionOut)
def update_existing_rule(rule_id: str, rule: ConstitutionUpdate, db: Session = Depends(get_db)):
    updated = update_rule(db, rule_id, rule)
    if not updated:
        raise HTTPException(status_code=404, detail="Rule not found")
    return updated

@router.delete("/{rule_id}", response_model=ConstitutionOut)
def delete_existing_rule(rule_id: str, db: Session = Depends(get_db)):
    deleted = delete_rule(db, rule_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Rule not found")
    return deleted
