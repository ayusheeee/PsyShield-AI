from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.models import analysis as _analysis_model  # noqa: F401
from app.models import user as _user_model  # noqa: F401
from app.routes import analysis, auth, simulation

app = FastAPI(title=settings.app_name, version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health_check():
    return {"status": "ok", "service": settings.app_name}


app.include_router(analysis.router, prefix="/api")
app.include_router(simulation.router, prefix="/api")
app.include_router(auth.router, prefix="/api")
