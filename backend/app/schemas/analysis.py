from datetime import datetime
from pydantic import BaseModel, Field


class AnalysisRequest(BaseModel):
    message: str = Field(min_length=10, description="Suspicious message or email content")


class TacticScores(BaseModel):
    urgency: float
    fear_manipulation: float
    authority_pressure: float
    reward_bait: float
    scarcity_tactics: float
    trust_exploitation: float


class AnalysisResponse(BaseModel):
    id: int
    message: str
    risk_label: str
    risk_score: float
    explanation: str
    tactic_scores: TacticScores
    created_at: datetime

    class Config:
        from_attributes = True


class SimulationRequest(BaseModel):
    scenario: str = Field(default="generic workplace phishing")


class SimulationResponse(BaseModel):
    simulated_message: str
    safety_note: str
