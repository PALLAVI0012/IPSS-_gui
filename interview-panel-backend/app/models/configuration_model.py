from sqlalchemy import Column, String, Integer
from app.database import Base

class Configuration(Base):
    __tablename__ = "configuration"

    id = Column(String, primary_key=True, index=True)
    configName = Column(String, nullable=False)
    value = Column(String, nullable=False)
    description = Column(String, nullable=False)
    priority = Column(Integer, nullable=False)
