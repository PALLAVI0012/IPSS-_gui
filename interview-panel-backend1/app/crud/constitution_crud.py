
from sqlalchemy.orm import Session
from app.models.constitution_model import Constitution
from app.schemas.constitution_schema import ConstitutionCreate, ConstitutionUpdate

def get_all_constitutions(db: Session):
    return db.query(Constitution).all()

def get_constitution_by_id(db: Session, constitution_id: str):
    return db.query(Constitution).filter(Constitution.id == constitution_id).first()

def create_constitution(db: Session, constitution: ConstitutionCreate):
    db_const = Constitution(**constitution.dict())
    db.add(db_const)
    db.commit()
    db.refresh(db_const)
    return db_const

def update_constitution(db: Session, constitution_id: str, constitution: ConstitutionUpdate):
    db_const = get_constitution_by_id(db, constitution_id)
    if not db_const:
        return None
    for key, value in constitution.dict().items():
        setattr(db_const, key, value)
    db.commit()
    db.refresh(db_const)
    return db_const

def delete_constitution(db: Session, constitution_id: str):
    db_const = get_constitution_by_id(db, constitution_id)
    if db_const:
        db.delete(db_const)
        db.commit()
    return db_const
