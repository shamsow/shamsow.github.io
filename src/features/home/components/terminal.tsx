'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface TerminalProps {
  className?: string
  typingSpeed?: number
  lines?: string[]
  lineDelay?: number
}

function CommandLine({ line }: { line: string }) {
  const separatorIndex = line.indexOf(' ')
  const command = separatorIndex === -1 ? line : line.slice(0, separatorIndex)
  const argument = separatorIndex === -1 ? '' : line.slice(separatorIndex)

  return (
    <span className="min-w-0 break-words whitespace-pre-wrap">
      <span className="text-[#e8d880]">{command}</span>
      <span className="text-[#7ecdcb]">{argument}</span>
    </span>
  )
}

function OutputLine({ line }: { line: string }) {
  const separatorIndex = line.indexOf(':')

  if (separatorIndex === -1) {
    return <span className="min-w-0 break-words whitespace-pre-wrap">{line}</span>
  }

  const key = line.slice(0, separatorIndex)
  const value = line.slice(separatorIndex + 1)

  return (
    <span className="min-w-0 break-words whitespace-pre-wrap">
      <span className="text-[#7ecdcb]">{key}</span>
      <span className="text-white/40">:</span>
      {value.split(/(·)/).map((part, index) =>
        part === '·' ? (
          <span key={index} className="text-white/30">
            {part}
          </span>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </span>
  )
}

export function Terminal({ className, typingSpeed = 8, lineDelay = 50, lines = [] }: TerminalProps) {
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const contentKey = lines.join('\n')

  useEffect(() => {
    setCurrentLine(0)
    setCurrentChar(0)
  }, [contentKey])

  useEffect(() => {
    if (currentLine >= lines.length) return

    const timer = setTimeout(
      () => {
        if (currentChar < lines[currentLine].length) {
          setCurrentChar((prev) => prev + 1)
        } else {
          setCurrentLine((prev) => prev + 1)
          setCurrentChar(0)
        }
      },
      currentChar === lines[currentLine].length ? lineDelay : typingSpeed
    )

    return () => clearTimeout(timer)
  }, [contentKey, currentLine, currentChar, lineDelay, lines, typingSpeed])

  const displayedLines = [
    ...lines.slice(0, currentLine),
    currentLine < lines.length ? lines[currentLine].slice(0, currentChar) : ''
  ]

  return (
    <div className={cn('mx-auto w-full max-w-3xl', className)}>
      <div className="overflow-hidden rounded-lg bg-slate-800 shadow-lg backdrop-blur-sm">
        {/* Terminal Header */}
        <div className="flex items-center px-4 py-2">
          <div className="flex gap-2">
            <div className="h-3 w-3 rounded-full border border-[#d84b3a] bg-[#e25544]" />
            <div className="h-3 w-3 rounded-full border border-[#e0a12b] bg-[#f5b640]" />
            <div className="h-3 w-3 rounded-full border border-[#6fa44b] bg-[#7cb058]" />
          </div>
          <div className="-ml-14 flex-1 text-center text-sm text-gray-400">oh-my-zsh</div>
        </div>

        {/* Terminal Content */}
        <div className="p-4 font-mono text-sm leading-relaxed">
          {displayedLines.map((line, i) => (
            <div key={i} className="flex items-start text-white/75">
              {i === 0 || i == lines.length ? (
                <span className="mr-2 flex">
                  <span className="text-[#ea7e7d]">shamsow</span>
                  <span className="text-[#e8d880]">@</span>
                  <span className="text-[#7ecdcb]">~/terminal</span>
                  <span className="text-[#50cd70]">$ </span>
                </span>
              ) : (
                <span>
                  <span className="text-[#50cd70]">&gt;&nbsp;</span>
                </span>
              )}
              {line ? (
                i === 0 ? (
                  <CommandLine line={line} />
                ) : (
                  <OutputLine line={line} />
                )
              ) : (
                <span className="animate-pulse text-white/75">▊</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
