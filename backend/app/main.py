from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import projects, contact, auth

app = FastAPI(
    title="Portfolio API",
    description="Backend API for Varun Kumar's Portfolio",
    version="1.0.0"
)

# Configure CORS
origins = [
    "http://localhost:5173", # Vite default
    # "https://your-vercel-domain.vercel.app" # To be added later
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(projects.router, prefix="/api/projects", tags=["projects"])
app.include_router(contact.router, prefix="/api/contact", tags=["contact"])
app.include_router(auth.router, prefix="/api/auth", tags=["auth"])

@app.get("/")
def read_root():
    return {"message": "Welcome to Varun Kumar's Portfolio API"}
