from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.dependencies import get_current_user
from app.models.analysis import AnalysisRecord
from app.models.user import User
from app.schemas.analysis import AnalysisRequest, AnalysisResponse, TacticScores
from app.services.analysis_service import analyze_with_openai_placeholder

router = APIRouter(prefix="/analysis", tags=["analysis"])


@router.post("", response_model=AnalysisResponse)
def analyze_message(
    payload: AnalysisRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    if len(payload.message.strip()) < 10:
        raise HTTPException(status_code=400, detail="Message is too short for meaningful analysis.")

    result = analyze_with_openai_placeholder(payload.message)
    record = AnalysisRecord(
        user_id=current_user.id,
        message=payload.message,
        risk_label=result["risk_label"],
        risk_score=result["risk_score"],
        explanation=result["explanation"],
        urgency=result["tactic_scores"]["urgency"],
        fear_manipulation=result["tactic_scores"]["fear_manipulation"],
        authority_pressure=result["tactic_scores"]["authority_pressure"],
        reward_bait=result["tactic_scores"]["reward_bait"],
        scarcity_tactics=result["tactic_scores"]["scarcity_tactics"],
        trust_exploitation=result["tactic_scores"]["trust_exploitation"],
    )
    db.add(record)
    db.commit()
    db.refresh(record)

    return AnalysisResponse(
        id=record.id,
        message=record.message,
        risk_label=record.risk_label,
        risk_score=record.risk_score,
        explanation=record.explanation,
        tactic_scores=TacticScores(
            urgency=record.urgency,
            fear_manipulation=record.fear_manipulation,
            authority_pressure=record.authority_pressure,
            reward_bait=record.reward_bait,
            scarcity_tactics=record.scarcity_tactics,
            trust_exploitation=record.trust_exploitation,
        ),
        created_at=record.created_at,
    )


@router.get("/history", response_model=list[AnalysisResponse])
def get_analysis_history(
    db: Session = Depends(get_db), current_user: User = Depends(get_current_user)
):
    records = (
        db.query(AnalysisRecord)
        .filter(AnalysisRecord.user_id == current_user.id)
        .order_by(AnalysisRecord.created_at.desc())
        .limit(50)
        .all()
    )
    return [
        AnalysisResponse(
            id=r.id,
            message=r.message,
            risk_label=r.risk_label,
            risk_score=r.risk_score,
            explanation=r.explanation,
            tactic_scores=TacticScores(
                urgency=r.urgency,
                fear_manipulation=r.fear_manipulation,
                authority_pressure=r.authority_pressure,
                reward_bait=r.reward_bait,
                scarcity_tactics=r.scarcity_tactics,
                trust_exploitation=r.trust_exploitation,
            ),
            created_at=r.created_at,
        )
        for r in records
    ]
