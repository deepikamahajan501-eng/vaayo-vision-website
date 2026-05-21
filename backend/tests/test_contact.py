import pytest
import requests
import os

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', '').rstrip('/')

# Contact form backend tests

class TestContactAPI:
    """Tests for POST and GET /api/contact"""

    def test_root(self):
        r = requests.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert "Vaayo Vision" in r.json().get("message", "")

    def test_post_contact(self):
        payload = {
            "name": "TEST_User",
            "email": "test@example.com",
            "phone": "+1-555-000-0000",
            "message": "TEST_ Hello from automated test"
        }
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200
        data = r.json()
        assert data["name"] == "TEST_User"
        assert data["email"] == "test@example.com"
        assert "id" in data
        assert "created_at" in data
        return data["id"]

    def test_get_contacts(self):
        # First create one
        payload = {"name": "TEST_Get", "email": "testget@example.com", "message": "TEST_get test"}
        requests.post(f"{BASE_URL}/api/contact", json=payload)

        r = requests.get(f"{BASE_URL}/api/contact")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) > 0
        # Check no _id field (MongoDB ObjectId)
        for item in data:
            assert "_id" not in item

    def test_post_contact_missing_required_fields(self):
        r = requests.post(f"{BASE_URL}/api/contact", json={"name": "Only Name"})
        assert r.status_code == 422

    def test_post_contact_optional_phone(self):
        payload = {"name": "TEST_NoPhone", "email": "nophone@example.com", "message": "No phone test"}
        r = requests.post(f"{BASE_URL}/api/contact", json=payload)
        assert r.status_code == 200
        assert r.json()["phone"] == ""
