import { createClient } from '@supabase/supabase-js'

const URL = 'https://bamtiyhqkhotcmiwbvlt.supabase.co'
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJhbXRpeWhxa2hvdGNtaXdidmx0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3NDEyMDIsImV4cCI6MjA5MjMxNzIwMn0.0xKVsA-_AOfy7hMNFVvKebXNFZTK85iuwtkUnxo6jRM'

export const supabase = createClient(URL, API_KEY)

