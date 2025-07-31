from pydantic import BaseModel, EmailStr, Field
from typing import List

class MemberBase(BaseModel):
    name: str
    email: EmailStr
    phone: str
    skills: List[str]
    experience: int
    department: str
    designation: str
    qualification: str

class MemberCreate(MemberBase):
    empId: str

class MemberUpdate(MemberBase):
    pass

class MemberOut(MemberCreate):
    class Config:
        from_attributes = True
