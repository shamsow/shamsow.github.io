import { useEffect, useState } from 'react'

// import { SUPABASE_TABLE_NAME } from '@/lib/constants'
// import supabase from '@/lib/supabase/public'

export const useViewData = (slug) => {
  const [viewData, setViewData] = useState(null)

  useEffect(() => {
    async function getViewData() {
      try {
        // Commented out Supabase implementation
        // const supabaseQuery = supabase.from(SUPABASE_TABLE_NAME).select('slug, view_count')
        // if (slug) supabaseQuery.eq('slug', slug)
        // const { data: supabaseData } = await supabaseQuery
        // if (supabaseData) setViewData(supabaseData)

        // Simple local implementation
        const localData = slug 
          ? [{ slug, view_count: 0 }]
          : []
        setViewData(localData)
      } catch (error) {
        console.info('Error fetching view data:', error)
      }
    }

    getViewData()
  }, [slug])

  // Commented out Supabase realtime subscription
  /*
  useEffect(() => {
    function handleRealtimeChange(payload) {
      if (payload?.new?.slug) {
        setViewData((prev) => {
          if (!prev) return null
          const index = prev.findIndex((item) => item.slug === payload.new.slug)
          index !== -1 ? (prev[index] = payload.new) : prev.push(payload.new)
          return [...prev]
        })
      }
    }

    const channel = supabase
      .channel('supabase_realtime')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: SUPABASE_TABLE_NAME,
          ...(slug && { filter: `slug=eq.${slug}` })
        },
        handleRealtimeChange
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [slug])
  */

  return viewData
}
