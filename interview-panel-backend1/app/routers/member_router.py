from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas import member_schema as schemas

from app.database import get_db
from app.crud import member_crud

router = APIRouter(prefix="/api/members", tags=["Members"])

@router.get("/", response_model=list[schemas.MemberOut])
def get_members(db: Session = Depends(get_db)):
    members = member_crud.get_all_members(db)
    for m in members:
        m.skills = m.skills.split(",") if isinstance(m.skills, str) else m.skills
    return members

@router.get("/{emp_id}", response_model=schemas.MemberOut)
def get_member(emp_id: str, db: Session = Depends(get_db)):
    member = member_crud.get_member_by_empId(db, emp_id)

    if not member:
        raise HTTPException(status_code=404, detail="Member not found")
    member.skills = member.skills.split(",") if isinstance(member.skills, str) else member.skills
    return member

@router.post("/", response_model=schemas.MemberOut)
def create_member(member: schemas.MemberCreate, db: Session = Depends(get_db)):
    new_member = member_crud.create_member(db, member)
    new_member.skills = new_member.skills.split(",") if isinstance(new_member.skills, str) else new_member.skills
    return new_member

@router.put("/{emp_id}", response_model=schemas.MemberOut)
def update_member(emp_id: str, member: schemas.MemberUpdate, db: Session = Depends(get_db)):
    updated = member_crud.update_member(db, emp_id, member)
    if not updated:
        raise HTTPException(status_code=404, detail="Member not found")
    updated.skills = updated.skills.split(",") if isinstance(updated.skills, str) else updated.skills
    return updated

@router.delete("/{emp_id}")
def delete_member(emp_id: str, db: Session = Depends(get_db)):
    if not member_crud.delete_member(db, emp_id):
        raise HTTPException(status_code=404, detail="Member not found")
    return {"message": "Member deleted successfully"}
