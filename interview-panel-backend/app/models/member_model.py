from sqlalchemy import Column, String, Integer
from app.database import Base

class Member(Base):
    __tablename__ = "members"

    empId = Column(String, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    skills = Column(String, nullable=False)  # Stored as comma-separated string
    experience = Column(Integer, nullable=False)
    department = Column(String, nullable=False)
    designation = Column(String, nullable=False)
    qualification = Column(String, nullable=False)
