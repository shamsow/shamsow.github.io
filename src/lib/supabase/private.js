import { createClient } from '@supabase/supabase-js'

// Supabase integration temporarily disabled
/*
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Missing env vars SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
}

const privateClient = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
*/

// Temporary mock client
const privateClient = {
  rpc: async () => ({ data: null, error: null }),
  from: () => ({
    select: () => ({
      eq: () => ({ data: [], error: null })
    })
  })
}

export default privateClient
