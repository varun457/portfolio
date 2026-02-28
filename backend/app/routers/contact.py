from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from ..config.database import supabase

router = APIRouter()

class ContactForm(BaseModel):
    name: str
    email: EmailStr
    message: str

@router.post("/")
def submit_contact_form(data: ContactForm):
    try:
        payload = {
            "name": data.name,
            "email": data.email,
            "message": data.message
        }
        supabase.table("contact_messages").insert(payload).execute()
        return {"message": "Message received successfully! I'll get back to you soon."}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/")
def get_messages():
    """Admin endpoint to retrieve all contact messages."""
    try:
        response = supabase.table("contact_messages").select("*").order("created_at", desc=True).execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
