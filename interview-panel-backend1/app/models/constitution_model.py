
from sqlalchemy import Column, String, Integer
from app.database import Base

class Constitution(Base):
    __tablename__ = "constitutions"

    id = Column(String, primary_key=True, index=True)
    ruleName = Column(String, nullable=False)
    description = Column(String, nullable=False)
    applicableTo = Column(String, nullable=False)
    weight = Column(Integer, nullable=False)
