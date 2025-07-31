from pydantic import BaseModel, Field

class ConstitutionBase(BaseModel):
    ruleName: str
    description: str
    applicableTo: str
    weight: int

class ConstitutionCreate(ConstitutionBase):
    id: str

class ConstitutionUpdate(ConstitutionBase):
    pass

class ConstitutionOut(ConstitutionCreate):
    class Config:
        from_attributes = True
