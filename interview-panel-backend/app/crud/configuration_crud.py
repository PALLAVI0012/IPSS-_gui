from sqlalchemy.orm import Session
from app.models.configuration_model import Configuration
from app.schemas.configuration_schema import ConfigurationCreate, ConfigurationUpdate

def get_all_configurations(db: Session):
    return db.query(Configuration).all()

def get_configuration_by_id(db: Session, config_id: str):
    return db.query(Configuration).filter(Configuration.id == config_id).first()

def create_configuration(db: Session, config: ConfigurationCreate):
    db_config = Configuration(**config.dict())
    db.add(db_config)
    db.commit()
    db.refresh(db_config)
    return db_config

def update_configuration(db: Session, config_id: str, config: ConfigurationUpdate):
    db_config = get_configuration_by_id(db, config_id)
    if not db_config:
        return None
    for key, value in config.dict().items():
        setattr(db_config, key, value)
    db.commit()
    db.refresh(db_config)
    return db_config

def delete_configuration(db: Session, config_id: str):
    db_config = get_configuration_by_id(db, config_id)
    if not db_config:
        return None
    db.delete(db_config)
    db.commit()
    return db_config
