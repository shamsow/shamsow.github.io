'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useMemo } from 'react'

import { ScrollArea } from '@/components/layout/scroll-area'
import { useKeyPress } from '@/hooks/useKeyPress'
import { cn } from '@/lib/utils'

const keyCodePathnameMapping = {
  Digit1: '/',
  Digit2: '/journey',
  Digit3: '/publications',
  Digit4: '/travels',
  Digit5: '/writing'
}

export const SideMenu = ({ children, title, headerAction, isInner }) => {
  const router = useRouter()
  const pathname = usePathname()
  useKeyPress(onKeyPress, Object.keys(keyCodePathnameMapping))

  function onKeyPress(event) {
    const key = event.code
    const targetPathname = keyCodePathnameMapping[key]
    if (targetPathname && targetPathname !== pathname) router.push(targetPathname)
  }

  const memoizedScrollArea = useMemo(
    () => (
      <ScrollArea
        className={cn(
          'hidden bg-zinc-50 lg:flex lg:flex-col lg:border-r',
          isInner ? 'lg:w-80 xl:w-96' : 'lg:w-60 xl:w-72'
        )}
      >
        {title && (
          <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b bg-zinc-50 px-5 py-3">
            <span className="text-sm font-semibold tracking-tight">{title}</span>
            {headerAction}
          </div>
        )}
        <div className="bg-zinc-50 p-3">{children}</div>
      </ScrollArea>
    ),
    [isInner, title, headerAction, children]
  )

  return memoizedScrollArea
}
