import random


SIMULATION_TEMPLATES = [
    "Urgent: Your payroll access will be suspended in 2 hours unless you verify your credentials here: {link}",
    "Security Alert from IT Admin: We detected unusual login activity. Confirm your account immediately at {link}.",
    "Congratulations! You have been selected for an employee reward bonus. Claim it now before it expires: {link}",
    "Final Notice from Compliance Team: Complete mandatory security re-validation today to avoid account lockout: {link}",
]


def generate_simulated_attack(scenario: str) -> str:
    link_stub = "http://security-verification-portal.example"
    template = random.choice(SIMULATION_TEMPLATES)
    return f"[Scenario: {scenario}] {template.format(link=link_stub)}"
