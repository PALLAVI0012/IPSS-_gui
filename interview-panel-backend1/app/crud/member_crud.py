
import uuid
from sqlalchemy.orm import Session
from app.models import member_model
from app.schemas import member_schema

def generate_emp_id(db: Session):
    count = db.query(member_model.Member).count()
    return f"M{101 + count}"

def get_all_members(db: Session):
    return db.query(member_model.Member).all()

def get_member_by_empId(db: Session, empId: str):
    return db.query(member_model.Member).filter(member_model.Member.empId == empId).first()

def create_member(db: Session, member: member_schema.MemberCreate):
    empId = generate_emp_id(db)
    db_member = member_model.Member(
        id=str(uuid.uuid4()),
        empId=empId,
        name=member.name,
        email=member.email,
        phone=member.phone,
        skills=",".join(member.skills),
        experience=member.experience,
        department=member.department,
        designation=member.designation,
        qualification=member.qualification,
    )
    db.add(db_member)
    db.commit()
    db.refresh(db_member)
    return db_member

def update_member(db: Session, empId: str, member: member_schema.MemberUpdate):
    db_member = get_member_by_empId(db, empId)
    if not db_member:
        return None
    db_member.name = member.name
    db_member.email = member.email
    db_member.phone = member.phone
    db_member.skills = ",".join(member.skills)
    db_member.experience = member.experience
    db_member.department = member.department
    db_member.designation = member.designation
    db_member.qualification = member.qualification
    db.commit()
    db.refresh(db_member)
    return db_member

def delete_member(db: Session, empId: str):
    db_member = get_member_by_empId(db, empId)
    if db_member:
        db.delete(db_member)
        db.commit()
        return True
    return False
