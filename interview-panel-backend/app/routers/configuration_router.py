from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.schemas.configuration_schema import (
    ConfigurationCreate, ConfigurationUpdate, ConfigurationOut
)
from app.crud.configuration_crud import (
    get_all_configurations, get_configuration_by_id,
    create_configuration, update_configuration, delete_configuration
)
from app.database import get_db

router = APIRouter(prefix="/api/configurations", tags=["Configuration"])

@router.get("/", response_model=list[ConfigurationOut])
def read_all_configurations(db: Session = Depends(get_db)):
    return get_all_configurations(db)

@router.get("/{config_id}", response_model=ConfigurationOut)
def read_configuration(config_id: str, db: Session = Depends(get_db)):
    config = get_configuration_by_id(db, config_id)
    if not config:
        raise HTTPException(status_code=404, detail="Configuration not found")
    return config

@router.post("/", response_model=ConfigurationOut)
def create_new_configuration(config: ConfigurationCreate, db: Session = Depends(get_db)):
    return create_configuration(db, config)

@router.put("/{config_id}", response_model=ConfigurationOut)
def update_existing_configuration(config_id: str, config: ConfigurationUpdate, db: Session = Depends(get_db)):
    updated = update_configuration(db, config_id, config)
    if not updated:
        raise HTTPException(status_code=404, detail="Configuration not found")
    return updated

@router.delete("/{config_id}", response_model=ConfigurationOut)
def delete_existing_configuration(config_id: str, db: Session = Depends(get_db)):
    deleted = delete_configuration(db, config_id)
    if not deleted:
        raise HTTPException(status_code=404, detail="Configuration not found")
    return deleted
