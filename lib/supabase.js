import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://lizeysdianeusxciypiy.supabase.co"
const supabaseKey = "sb_publishable_7Pt-yrM54nYGncZFA2Sojg_UdqH5Zdy"

export const supabase = createClient(supabaseUrl, supabaseKey)