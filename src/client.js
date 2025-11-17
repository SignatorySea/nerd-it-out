import { createClient } from "@supabase/supabase-js";

const URL= 'https://ftonixryihjptzypwxis.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ0b25peHJ5aWhqcHR6eXB3eGlzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5OTMyOTAsImV4cCI6MjA3ODU2OTI5MH0.XH6sEGx9xpxvDQuEOFfLmEkxx55EE02tkLZQSXQOwJ8';

const supabase = createClient(URL, API_KEY);


export default supabase;