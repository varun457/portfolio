from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List
from ..config.database import supabase

router = APIRouter()

class Project(BaseModel):
    id: Optional[int] = None
    title: str
    description: str
    tech_stack: Optional[List[str]] = []
    github_link: Optional[str] = None
    live_link: Optional[str] = None
    image_url: Optional[str] = None
    tags: Optional[List[str]] = []
    featured: Optional[bool] = False

@router.get("/")
def get_projects():
    try:
        response = supabase.table("projects").select("*").order("id").execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{project_id}")
def get_project(project_id: int):
    try:
        response = supabase.table("projects").select("*").eq("id", project_id).single().execute()
        if not response.data:
            raise HTTPException(status_code=404, detail="Project not found")
        return response.data
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/")
def create_project(project: Project):
    try:
        data = project.model_dump(exclude={"id"})
        response = supabase.table("projects").insert(data).execute()
        return response.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/{project_id}")
def update_project(project_id: int, project: Project):
    try:
        data = project.model_dump(exclude={"id"})
        response = supabase.table("projects").update(data).eq("id", project_id).execute()
        return response.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{project_id}")
def delete_project(project_id: int):
    try:
        supabase.table("projects").delete().eq("id", project_id).execute()
        return {"message": f"Project {project_id} deleted successfully"}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
