'use client'

import { useCallback, useMemo } from 'react'

import { BookmarkCard } from '@/components/bookmark-card'
import { cn } from '@/lib/utils'

export const BookmarkList = ({ initialData, id }) => {
  const getChunks = useCallback(() => {
    const firstChunk = []
    const lastChunk = []
    initialData.forEach((element, index) => {
      if (index % 2 === 0) {
        firstChunk.push(element)
      } else {
        lastChunk.push(element)
      }
    })
    return [[...firstChunk], [...lastChunk]]
  }, [initialData])

  const chunks = useMemo(() => getChunks(), [getChunks])

  const memoizedBookmarks = useMemo(() => {
    return initialData.map((bookmark, bookmarkIndex) => (
      <div
        key={`bookmark_${bookmarkIndex}`}
        className="grid gap-4 place-content-start"
      >
        <BookmarkCard key={bookmark._id} bookmark={bookmark} order={bookmarkIndex} />
      </div>
    ))
  }, [initialData])

  const memoizedChunks = useMemo(() => {
    return chunks.map((chunk, chunkIndex) => (
      <div
        key={`chunk_${chunkIndex}`}
        className="grid gap-4 place-content-start"
      >
        {chunk.map((bookmark, bookmarkIndex) => (
          <BookmarkCard key={bookmark._id} bookmark={bookmark} order={bookmarkIndex} />
        ))}
      </div>
    ))
  }, [chunks])

  return (
    <div>
      <div className="flex flex-col gap-4 @lg:hidden">{memoizedBookmarks}</div>
      <div className="hidden @lg:grid @lg:grid-cols-2 @lg:gap-4">{memoizedChunks}</div>
      {initialData.length === 0 && (
        <div className="mt-8 flex min-h-16 flex-col items-center justify-center lg:mt-12">
          <span>No bookmarks found.</span>
        </div>
      )}
    </div>
  )
}
