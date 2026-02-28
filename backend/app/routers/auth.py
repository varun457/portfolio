from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class LoginData(BaseModel):
    email: str
    password: str

@router.post("/login")
def login(data: LoginData):
    # Mock login
    if data.email == "admin@example.com" and data.password == "admin":
        return {"access_token": "mock_jwt_token", "token_type": "bearer"}
    return {"error": "Invalid credentials"}
