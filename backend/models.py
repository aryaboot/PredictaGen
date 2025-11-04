from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    predictions = relationship("Prediction", back_populates="user")

class Disease(Base):
    __tablename__ = "diseases"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(200), nullable=False)
    inheritance_type = Column(String(50), nullable=False)  # dominant, recessive, polygenic
    default_risk = Column(Float, default=0.0)
    recommendation = Column(Text, nullable=True)

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    
    father_disease = Column(String(200), nullable=False)
    father_risk = Column(Float, nullable=False)
    mother_disease = Column(String(200), nullable=False)
    mother_risk = Column(Float, nullable=False)
    
    inheritance_type = Column(String(50), nullable=False)
    child_risk = Column(Float, nullable=False)
    risk_level = Column(String(50), nullable=False)
    recommendation = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="predictions")

