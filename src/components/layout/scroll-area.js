import { SCROLL_AREA_ID } from '@/config/site'
import { cn } from '@/lib/utils'

export const ScrollArea = ({ useScrollAreaId = false, className, ...rest }) => (
  <div
    {...(useScrollAreaId && { id: SCROLL_AREA_ID })}
    className={cn('scrollable-area relative flex w-full min-w-0 flex-col', className)}
    {...rest}
  />
)
