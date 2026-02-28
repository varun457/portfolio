import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_read_main():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "Welcome to Varun Kumar's Portfolio API"}

def test_get_projects():
    response = client.get("/api/projects/")
    assert response.status_code == 200
    assert isinstance(response.json(), list)

def test_submit_contact():
    data = {"name": "Test User", "email": "test@example.com", "message": "Test message"}
    response = client.post("/api/contact/", json=data)
    assert response.status_code == 200
    assert "Message received successfully!" in response.json()["message"]

def test_submit_contact_invalid():
    # Missing email
    data = {"name": "Test User", "message": "Test message"}
    response = client.post("/api/contact/", json=data)
    assert response.status_code == 422 # Validation Error
