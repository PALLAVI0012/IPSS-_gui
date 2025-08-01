from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import configuration_schema as schema
from app.crud import configuration_crud
from app.models.configuration_model import Configuration

router = APIRouter(prefix="/api/configurations", tags=["Configurations"])

@router.get("/", response_model=list[schema.ConfigurationOut])
def get_all(db: Session = Depends(get_db)):
    return configuration_crud.get_all(db)

@router.get("/{id}", response_model=schema.ConfigurationOut)
def get_by_id(id: str, db: Session = Depends(get_db)):
    config = configuration_crud.get_by_id(db, id)
    if not config:
        raise HTTPException(status_code=404, detail="Configuration not found")
    return config

@router.post("/", response_model=schema.ConfigurationOut)
def create_configuration(config: schema.ConfigurationCreate, db: Session = Depends(get_db)):
    db_config = db.query(Configuration).filter(Configuration.id == config.id).first()
    if db_config:
        raise HTTPException(status_code=400, detail="Configuration ID already exists")

    new_config = configuration_crud.create_config_model(config.model_dump())
    db.add(new_config)
    db.commit()
    db.refresh(new_config)
    return new_config

@router.put("/{id}", response_model=schema.ConfigurationOut)
def update(id: str, config: schema.ConfigurationUpdate, db: Session = Depends(get_db)):
    updated = configuration_crud.update(db, id, config)
    if not updated:
        raise HTTPException(status_code=404, detail="Configuration not found")
    return updated

@router.delete("/{id}")
def delete(id: str, db: Session = Depends(get_db)):
    if not configuration_crud.delete(db, id):
        raise HTTPException(status_code=404, detail="Configuration not found")
    return {"message": "Configuration deleted successfully"}
