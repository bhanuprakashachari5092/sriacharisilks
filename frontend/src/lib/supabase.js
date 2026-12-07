import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://coowcrmxbvaavtmckgex.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNvb3djcm14YnZhYXZ0bWNrZ2V4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzMxNTEyMzMsImV4cCI6MjA4ODcyNzIzM30.U0CJPJ0AIxIYbbH_VaITtklk8nHnlGhFa8H_Hgv04Fc";

export const supabase = createClient(supabaseUrl, supabaseKey);
