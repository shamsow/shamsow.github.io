import { createClient } from '@supabase/supabase-js'

// Supabase integration temporarily disabled
/*
if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
  throw new Error('Missing env vars SUPABASE_URL or SUPABASE_ANON_KEY')
}

const publicClient = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
*/

// Temporary mock client
const publicClient = {
  channel: () => ({
    on: () => ({
      subscribe: () => ({})
    }),
    removeChannel: () => {}
  }),
  from: () => ({
    select: () => ({
      eq: () => ({ data: [], error: null })
    })
  })
}

export default publicClient
