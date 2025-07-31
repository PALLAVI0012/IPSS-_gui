from sqlalchemy.orm import Session
from app.models.constitution_model import Constitution
from app.schemas.constitution_schema import ConstitutionCreate, ConstitutionUpdate

def get_all_rules(db: Session):
    return db.query(Constitution).all()

def get_rule_by_id(db: Session, rule_id: str):
    return db.query(Constitution).filter(Constitution.id == rule_id).first()

def create_rule(db: Session, rule: ConstitutionCreate):
    db_rule = Constitution(**rule.dict())
    db.add(db_rule)
    db.commit()
    db.refresh(db_rule)
    return db_rule

def update_rule(db: Session, rule_id: str, rule: ConstitutionUpdate):
    db_rule = get_rule_by_id(db, rule_id)
    if not db_rule:
        return None
    for key, value in rule.dict().items():
        setattr(db_rule, key, value)
    db.commit()
    db.refresh(db_rule)
    return db_rule

def delete_rule(db: Session, rule_id: str):
    db_rule = get_rule_by_id(db, rule_id)
    if not db_rule:
        return None
    db.delete(db_rule)
    db.commit()
    return db_rule
