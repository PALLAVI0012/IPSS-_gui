from sqlalchemy import Column, String
from app.database import Base

class Configuration(Base):
    __tablename__ = "configurations"

    id = Column(String, primary_key=True, index=True)
    setting_name = Column(String, unique=True, index=True)
    value = Column(String)
    description = Column(String)
    module = Column(String)
