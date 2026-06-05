import { createClient } from '@supabase/supabase-js'
import { Database } from '@/types/database'

const supaBaseProjectUrl: string = process.env.PROJECT_URL || ''
const supaBaseKey: string = process.env.SUPABASE_KEY || ''

const supabaseClient = createClient<Database>(supaBaseProjectUrl, supaBaseKey)

export default supabaseClient
