from supabase import create_client, Client
from .settings import SUPABASE_URL, SUPABASE_KEY

def get_supabase() -> Client:
    """Returns a Supabase client using the service role key (full backend access)."""
    if not SUPABASE_URL or not SUPABASE_KEY:
        raise ValueError("SUPABASE_URL and SUPABASE_KEY must be set in .env")
    return create_client(SUPABASE_URL, SUPABASE_KEY)

# Singleton client for reuse across routes
supabase: Client = get_supabase()
