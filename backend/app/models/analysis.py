from datetime import datetime
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text
from sqlalchemy.orm import relationship

from app.core.database import Base


class AnalysisRecord(Base):
    __tablename__ = "analysis_records"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    message = Column(Text, nullable=False)
    risk_label = Column(String, nullable=False)
    risk_score = Column(Float, nullable=False)
    explanation = Column(Text, nullable=False)
    urgency = Column(Float, nullable=False, default=0.0)
    fear_manipulation = Column(Float, nullable=False, default=0.0)
    authority_pressure = Column(Float, nullable=False, default=0.0)
    reward_bait = Column(Float, nullable=False, default=0.0)
    scarcity_tactics = Column(Float, nullable=False, default=0.0)
    trust_exploitation = Column(Float, nullable=False, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)

    user = relationship("User")
