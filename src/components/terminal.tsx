'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface TerminalProps {
  className?: string
  lines?: string[]
}

export function Terminal({ className, lines = [] }: TerminalProps) {
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const typingSpeed = 20
  const lineDelay = 80

  useEffect(() => {
    if (currentLine >= lines.length) return

    const timer = setTimeout(
      () => {
        if (currentChar < lines[currentLine].length) {
          setDisplayedText((prev) => prev + lines[currentLine][currentChar])
          setCurrentChar((prev) => prev + 1)
        } else {
          setDisplayedText((prev) => prev + '\n')
          setCurrentLine((prev) => prev + 1)
          setCurrentChar(0)
        }
      },
      currentChar === lines[currentLine].length ? lineDelay : typingSpeed
    )

    return () => clearTimeout(timer)
  }, [currentLine, currentChar, lines])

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
          {displayedText.split('\n').map((line, i) => (
            <div key={i} className="flex items-center text-white/75">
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
              {line ? line : <span className="animate-pulse text-white/75">▊</span>}
            </div>
          ))}
          {currentLine < lines.length && <span className="animate-pulse text-white/75">▊</span>}
        </div>
      </div>
    </div>
  )
}
