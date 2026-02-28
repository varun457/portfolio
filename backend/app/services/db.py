from supabase import create_client, Client
from app.config.settings import SUPABASE_URL, SUPABASE_KEY

# Initialize Supabase client
if SUPABASE_URL and SUPABASE_KEY:
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
else:
    supabase = None
    print("Warning: Supabase credentials not found in environment variables. Running in mock mode.")
