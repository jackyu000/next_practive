import { createClient } from "@supabase/supabase-js"

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0enJkdWtxZHpnenFmbnRwYmhhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDYyMDIwNTMsImV4cCI6MjA2MTc3ODA1M30.eCtxempNYJztvhOpen6Z4v2hdc2Ag96CtjpfrxQFj74"
const supabaseUrl = "https://ftzrdukqdzgzqfntpbha.supabase.co"

export const supabase = createClient(supabaseUrl, supabaseKey)