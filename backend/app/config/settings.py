import os
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")           # service role key (backend only)
SUPABASE_ANON_KEY = os.getenv("SUPABASE_ANON_KEY") # anon key
