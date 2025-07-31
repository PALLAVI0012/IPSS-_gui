from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routers import candidate_router, member_router, constitution_router, configuration_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# routers
app.include_router(candidate_router.router, prefix="/api/candidates", tags=["Candidates"])
app.include_router(member_router.router, prefix="/api/members", tags=["Members"])
app.include_router(constitution_router.router, prefix="/api/constitution", tags=["Constitution"])
app.include_router(configuration_router.router, prefix="/api/configuration", tags=["Configuration"])
