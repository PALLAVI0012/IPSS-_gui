from sqlalchemy.orm import Session
from app.models.configuration_model import Configuration
from app.schemas.configuration_schema import ConfigurationUpdate

def get_all(db: Session):
    return db.query(Configuration).all()

def get_by_id(db: Session, config_id: str):
    return db.query(Configuration).filter(Configuration.id == config_id).first()

def create_config_model(data: dict):
    return Configuration(**data)

def update(db: Session, config_id: str, config: ConfigurationUpdate):
    db_config = db.query(Configuration).filter(Configuration.id == config_id).first()
    if not db_config:
        return None
    for key, value in config.model_dump().items():
        setattr(db_config, key, value)
    db.commit()
    db.refresh(db_config)
    return db_config

def delete(db: Session, config_id: str):
    db_config = db.query(Configuration).filter(Configuration.id == config_id).first()
    if not db_config:
        return False
    db.delete(db_config)
    db.commit()
    return True
