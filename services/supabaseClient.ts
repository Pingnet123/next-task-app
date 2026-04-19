import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLTC_SUPABASE_URL || 'https://aslxvxalzblicjtzncne.supabase.co';
const supabaseKey = process.env.NEXT_PUBLTC_SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFzbHh2eGFsemJsaWNqdHpuY25lIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUzNzE0OTksImV4cCI6MjA5MDk0NzQ5OX0.aSiEVKM_nVjW1kDKBzhXGKQSiNcWwxWGBrWO1qdEtg8';

export const supabase = createClient(supabaseUrl,supabaseKey)


// export const supabase = createClient(
// process.env.NEXT_PUBLTC_SUPABASE_URL |,
// process.env.NEXT_PUBLTC_SUPABASE_KEY |
//)