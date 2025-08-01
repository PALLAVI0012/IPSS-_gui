from pydantic import BaseModel
from typing import List, Optional

class MemberBase(BaseModel):
    name: str
    email: str
    phone: str
    skills: List[str]
    experience: int
    department: str
    designation: str
    qualification: str

class MemberCreate(MemberBase):
    empId: Optional[str] = None  

class MemberUpdate(MemberBase):
    pass  

class MemberOut(MemberBase):
    empId: str

    class Config:
        from_attributes = True  
