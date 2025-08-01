from pydantic import BaseModel

class ConfigurationBase(BaseModel):
    id: str
    setting_name: str
    value: str
    description: str
    module: str

class ConfigurationCreate(ConfigurationBase):
    pass

class ConfigurationUpdate(BaseModel):
    setting_name: str
    value: str
    description: str
    module: str

class ConfigurationOut(ConfigurationBase):
    class Config:
        from_attributes = True
