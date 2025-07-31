from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.member_schema import MemberCreate, MemberUpdate, MemberOut
from app.crud.member_crud import (
    get_all_members, get_member_by_id,
    create_member, update_member, delete_member
)
from app.database import get_db

router = APIRouter(prefix="/api/members", tags=["Members"])

@router.get("/", response_model=list[MemberOut])
def read_members(db: Session = Depends(get_db)):
    return get_all_members(db)

@router.get("/{emp_id}", response_model=MemberOut)
def read_member(emp_id: str, db: Session = Depends(get_db)):
    member = get_member_by_id(db, emp_id)
    if not member:
        raise HTTPException(status_code=404, detail="Member not found")
    return member

@router.post("/", response_model=MemberOut)
def create_new_member(member: MemberCreate, db: Session = Depends(get_db)):
    return create_member(db, member)

@router.put("/{emp_id}", response_model=MemberOut)
def update_existing_member(emp_id: str, member: MemberUpdate, db: Session = Depends(get_db)):
    updated = update_member(db, emp_id, member)
    if not updated:
        raise HTTPException(status_code=404, detail="Member not found")
    return updated

@router.delete("/{emp_id}", response_model=MemberOut)
def delete_existing_member(emp_id: str, db: Session = Depends(get_db)):
    deleted = delete_member(db, emp_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Member not found")
    return deleted
