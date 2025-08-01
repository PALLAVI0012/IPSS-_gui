
from sqlalchemy import Column, String, Integer
from app.database import Base

class Member(Base):
    __tablename__ = "members"

    id = Column(String, primary_key=True, index=True)  # UUID internally
    empId = Column(String, unique=True, index=True)
    name = Column(String)
    email = Column(String)
    phone = Column(String)
    skills = Column(String)  
    experience = Column(Integer)
    department = Column(String)
    designation = Column(String)
    qualification = Column(String)
