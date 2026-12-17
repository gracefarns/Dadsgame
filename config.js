/* =====================================================================
   Cross Your Fingers Tour — realtime backend settings
   ---------------------------------------------------------------------
   Solo play works with this file left as-is. To play together online
   (up to 12 players), paste your free Supabase project's details below.

   SETUP (about 5 minutes):
     1. Go to https://supabase.com and create a free account + new project.
     2. In the project, open  Project Settings → API  (or "Data API").
        Copy the "Project URL"   → paste into SUPABASE_URL below.
        Copy the "anon public" key (a long string starting with "eyJ…",
        or the newer "sb_publishable_…" key) → paste into SUPABASE_ANON_KEY.
     3. Realtime is on by default. In  Project Settings → Realtime, make
        sure public channels are allowed ("Allow public access" enabled).
        The game only uses Broadcast + Presence: no database tables needed.
     4. Save this file next to index.html and deploy both (see README.md).

   The anon key is meant to be public (it ships to every browser), so it is
   fine to commit it. Never put your "service_role" / secret key here.
   ===================================================================== */
window.CYFT_CONFIG = {
  SUPABASE_URL: '',        // e.g. 'https://abcdefghijklmnop.supabase.co'
  SUPABASE_ANON_KEY: ''    // e.g. 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9…'
};
