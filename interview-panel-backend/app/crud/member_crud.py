from sqlalchemy.orm import Session
from app.models.member_model import Member
from app.schemas.member_schema import MemberCreate, MemberUpdate

def get_all_members(db: Session):
    return db.query(Member).all()

def get_member_by_id(db: Session, emp_id: str):
    return db.query(Member).filter(Member.empId == emp_id).first()

def create_member(db: Session, member: MemberCreate):
    db_member = Member(
        empId=member.empId,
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

def update_member(db: Session, emp_id: str, member: MemberUpdate):
    db_member = get_member_by_id(db, emp_id)
    if not db_member:
        return None
    for key, value in member.dict().items():
        if key == "skills":
            setattr(db_member, key, ",".join(value))
        else:
            setattr(db_member, key, value)
    db.commit()
    db.refresh(db_member)
    return db_member

def delete_member(db: Session, emp_id: str):
    db_member = get_member_by_id(db, emp_id)
    if not db_member:
        return None
    db.delete(db_member)
    db.commit()
    return db_member
