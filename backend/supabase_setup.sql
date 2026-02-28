-- ============================================================
-- Varun Kumar Portfolio - Supabase Database Setup
-- Run this in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================

-- 1. Projects Table
CREATE TABLE IF NOT EXISTS projects (
    id          BIGSERIAL PRIMARY KEY,
    title       TEXT NOT NULL,
    description TEXT,
    tech_stack  TEXT[],          -- array of strings e.g. ARRAY['React', 'FastAPI']
    github_link TEXT,
    live_link   TEXT,
    image_url   TEXT,
    tags        TEXT[],
    featured    BOOLEAN DEFAULT FALSE,
    created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Contact Messages Table
CREATE TABLE IF NOT EXISTS contact_messages (
    id         BIGSERIAL PRIMARY KEY,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    message    TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies
-- Allow anyone to read projects (public portfolio)
CREATE POLICY "Projects are publicly readable"
    ON projects FOR SELECT USING (true);

-- Allow service role (backend) to do everything on projects
CREATE POLICY "Service role full access to projects"
    ON projects FOR ALL USING (auth.role() = 'service_role');

-- Allow anyone to insert a contact message (contact form)
CREATE POLICY "Anyone can submit a contact message"
    ON contact_messages FOR INSERT WITH CHECK (true);

-- Only service role can read contact messages (admin use)
CREATE POLICY "Service role can read contact messages"
    ON contact_messages FOR SELECT USING (auth.role() = 'service_role');

-- 5. Sample Project Data (edit with your real projects later)
INSERT INTO projects (title, description, tech_stack, github_link, live_link, tags, featured)
VALUES
    (
        'AI Image Generator',
        'A full-stack application using Stable Diffusion to generate high-quality images from text descriptions. Features user authentication and a gallery of generations.',
        ARRAY['React', 'FastAPI', 'Python', 'Supabase'],
        'https://github.com/varun/ai-image-gen',
        NULL,
        ARRAY['AI/ML', 'Full Stack'],
        TRUE
    ),
    (
        'E-Commerce Analytics Dashboard',
        'A comprehensive dashboard for e-commerce store owners to track sales, manage inventory, and view customer demographics using interactive charts.',
        ARRAY['React', 'Chart.js', 'Node.js', 'PostgreSQL'],
        'https://github.com/varun/ecommerce-dashboard',
        NULL,
        ARRAY['Data Viz', 'Frontend'],
        TRUE
    ),
    (
        'Secure Chat Application',
        'End-to-end encrypted real-time chat application featuring group chats, file sharing, and message persistence.',
        ARRAY['Next.js', 'Socket.io', 'MongoDB', 'WebRTC'],
        'https://github.com/varun/secure-chat',
        NULL,
        ARRAY['Real-time', 'Security'],
        FALSE
    );
