from pydantic import BaseModel

class ConfigurationBase(BaseModel):
    configName: str
    value: str
    description: str
    priority: int

class ConfigurationCreate(ConfigurationBase):
    id: str

class ConfigurationUpdate(ConfigurationBase):
    pass

class ConfigurationOut(ConfigurationCreate):
    class Config:
        from_attributes = True
