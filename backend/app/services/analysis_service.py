from typing import Dict, List


TACTIC_KEYWORDS: Dict[str, List[str]] = {
    "urgency": ["urgent", "immediately", "asap", "now", "final notice", "today only"],
    "fear_manipulation": ["suspended", "locked", "terminated", "penalty", "breach", "fraud alert"],
    "authority_pressure": ["ceo", "hr department", "it admin", "government", "compliance team"],
    "reward_bait": ["gift card", "reward", "bonus", "claim prize", "cashback", "free voucher"],
    "scarcity_tactics": ["limited", "expires", "only a few", "last chance", "running out"],
    "trust_exploitation": ["verify account", "trusted partner", "security team", "official notice"],
}


def _normalized_count(message: str, keywords: List[str]) -> float:
    lower_message = message.lower()
    hits = sum(1 for keyword in keywords if keyword in lower_message)
    return round(min(1.0, hits / max(1, len(keywords) // 2)), 2)


def analyze_psychological_tactics(message: str) -> dict:
    tactic_scores = {
        tactic: _normalized_count(message, keywords) for tactic, keywords in TACTIC_KEYWORDS.items()
    }
    weighted_score = (
        tactic_scores["urgency"] * 0.2
        + tactic_scores["fear_manipulation"] * 0.2
        + tactic_scores["authority_pressure"] * 0.2
        + tactic_scores["reward_bait"] * 0.15
        + tactic_scores["scarcity_tactics"] * 0.15
        + tactic_scores["trust_exploitation"] * 0.1
    )
    risk_score = round(min(1.0, weighted_score), 2)

    if risk_score < 0.35:
        risk_label = "Safe"
    elif risk_score < 0.7:
        risk_label = "Suspicious"
    else:
        risk_label = "High Risk"

    top_tactics = [t for t, score in tactic_scores.items() if score >= 0.5]
    if not top_tactics:
        explanation = "No strong psychological manipulation patterns were detected in this message."
    else:
        readable = ", ".join(t.replace("_", " ") for t in top_tactics)
        explanation = (
            f"This message appears to use {readable} to influence impulsive behavior and reduce scrutiny."
        )

    return {
        "risk_label": risk_label,
        "risk_score": risk_score,
        "explanation": explanation,
        "tactic_scores": tactic_scores,
    }


def analyze_with_openai_placeholder(message: str) -> dict:
    """
    Placeholder adapter for future OpenAI-backed inference.
    Replace internals with an API call while keeping route contracts stable.
    """
    return analyze_psychological_tactics(message)
