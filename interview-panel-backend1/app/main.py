from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from app.routers import member_router, candidate_router, configuration_router,constitution_router


from app.models import member_model, candidate_model, configuration_model


from app.database import engine, Base

app = FastAPI()


origins = ["http://localhost:4200"]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


app.include_router(candidate_router.router)
app.include_router(member_router.router)
app.include_router(configuration_router.router)
app.include_router(constitution_router.router)
