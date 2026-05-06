import { createClient } from '@supabase/supabase-js'

// These should be set as environment variables in production
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Allowed admin emails - CHANGE THIS TO YOUR GMAIL!
export const ALLOWED_ADMIN_EMAILS = ['xigxgxhic@gmail.com']

export const isAdminEmail = (email: string | null): boolean => {
  if (!email) return false
  return ALLOWED_ADMIN_EMAILS.includes(email.toLowerCase())
}
