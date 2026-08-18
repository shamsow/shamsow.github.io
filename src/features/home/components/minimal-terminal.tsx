'use client'

import { useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'

import { cn } from '@/lib/utils'

interface MinimalTerminalProps {
  className?: string
  lineDelay?: number
  lines?: string[]
  typingSpeed?: number
}

function CommandLine({ line }: { line: string }) {
  const separatorIndex = line.indexOf(' ')
  const command = separatorIndex === -1 ? line : line.slice(0, separatorIndex)
  const argument = separatorIndex === -1 ? '' : line.slice(separatorIndex)

  return (
    <span className="min-w-0 break-words whitespace-pre-wrap">
      <span className="font-medium text-white">{command}</span>
      <span className="text-gray-300">{argument}</span>
    </span>
  )
}

function OutputLine({ line }: { line: string }) {
  const separatorIndex = line.indexOf(':')

  if (separatorIndex === -1) {
    return <span className="min-w-0 break-words whitespace-pre-wrap text-gray-200">{line.trimStart()}</span>
  }

  const label = line.slice(0, separatorIndex).trim()
  const value = line.slice(separatorIndex + 1).trimStart()

  return (
    <span className="grid min-w-0 flex-1 grid-cols-[5.5rem_1fr] gap-2">
      <span className="text-gray-400">{label}</span>
      <span className="min-w-0 break-words whitespace-pre-wrap text-gray-200">{value}</span>
    </span>
  )
}

export function MinimalTerminal({ className, lineDelay = 50, lines = [], typingSpeed = 10 }: MinimalTerminalProps) {
  const shouldReduceMotion = useReducedMotion()
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const contentKey = lines.join('\n')

  useEffect(() => {
    setCurrentLine(0)
    setCurrentChar(0)
  }, [contentKey])

  useEffect(() => {
    if (shouldReduceMotion || currentLine >= lines.length) return

    const timer = setTimeout(
      () => {
        if (currentChar < lines[currentLine].length) {
          setCurrentChar((previous) => previous + 1)
        } else {
          setCurrentLine((previous) => previous + 1)
          setCurrentChar(0)
        }
      },
      currentChar === lines[currentLine].length ? lineDelay : typingSpeed
    )

    return () => clearTimeout(timer)
  }, [contentKey, currentChar, currentLine, lineDelay, lines, shouldReduceMotion, typingSpeed])

  const displayedLines = shouldReduceMotion
    ? lines
    : [...lines.slice(0, currentLine), currentLine < lines.length ? lines[currentLine].slice(0, currentChar) : '']
  const isComplete = shouldReduceMotion || currentLine >= lines.length

  return (
    <div
      className={cn(
        'mx-auto w-full max-w-3xl overflow-hidden rounded-lg border border-gray-800 bg-gray-950',
        className
      )}
    >
      <div className="flex h-9 items-center px-4">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-red-400/80" />
          <span className="size-3 rounded-full bg-amber-300/80" />
          <span className="size-3 rounded-full bg-emerald-400/80" />
        </div>
      </div>

      <div className="px-4 py-2 font-mono text-sm leading-6">
        {displayedLines.map((line, index) => (
          <div key={index} className="flex min-h-6 items-start">
            {index === 0 || (isComplete && index === lines.length) ? (
              <span className="mr-2 shrink-0 text-gray-400" aria-hidden="true">
                $
              </span>
            ) : (
              <span className="mr-2 w-2 shrink-0" aria-hidden="true" />
            )}

            {line ? (
              index === 0 ? (
                <CommandLine line={line} />
              ) : (
                <OutputLine line={line} />
              )
            ) : (
              <span className={cn('text-gray-400', !shouldReduceMotion && 'animate-pulse')}>▊</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
