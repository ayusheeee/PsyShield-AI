from fastapi import APIRouter

from app.schemas.analysis import SimulationRequest, SimulationResponse
from app.services.simulation_service import generate_simulated_attack

router = APIRouter(prefix="/simulation", tags=["simulation"])


@router.post("", response_model=SimulationResponse)
def generate_simulation(payload: SimulationRequest):
    message = generate_simulated_attack(payload.scenario)
    return SimulationResponse(
        simulated_message=message,
        safety_note="Training simulation only. Do not use this for malicious activity.",
    )
