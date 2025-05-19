'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'
import { TerminalIcon } from 'lucide-react'

interface TerminalProps {
  className?: string
  lines?: string[]
}

export function Terminal({ 
  className, 
  lines = []
}: TerminalProps) {
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [displayedText, setDisplayedText] = useState('')
  const typingSpeed = 20
  const lineDelay = 80

  useEffect(() => {
    if (currentLine >= lines.length) return

    const timer = setTimeout(() => {
      if (currentChar < lines[currentLine].length) {
        setDisplayedText(prev => prev + lines[currentLine][currentChar])
        setCurrentChar(prev => prev + 1)
      } else {
        setDisplayedText(prev => prev + '\n')
        setCurrentLine(prev => prev + 1)
        setCurrentChar(0)
      }
    }, currentChar === lines[currentLine].length ? lineDelay : typingSpeed)

    return () => clearTimeout(timer)
  }, [currentLine, currentChar, lines])

  return (
    <div className={cn('w-full max-w-3xl mx-auto', className)}>
      <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden backdrop-blur-sm">
        {/* Terminal Header */}
        <div className="px-4 py-2 flex items-center">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#e25544] border border-[#d84b3a]" />
            <div className="w-3 h-3 rounded-full bg-[#f5b640] border border-[#e0a12b]" />
            <div className="w-3 h-3 rounded-full bg-[#7cb058] border border-[#6fa44b]" />
          </div>
          <div className="flex-1 text-center text-sm text-gray-400 -ml-14">
              oh-my-zsh
          </div>
        </div>

        {/* Terminal Content */}
        <div className="p-4 font-mono text-sm leading-relaxed">
          {displayedText.split('\n').map((line, i) => (
            <div key={i} className="flex items-center text-white/75">
              {(i === 0 || i == lines.length) ? (
                <span className="flex mr-2">
                  <span className="text-[#ea7e7d]">shamsow</span>
                  <span className="text-[#e8d880]">@</span>
                  <span className="text-[#7ecdcb]">~/terminal</span>
                  <span className="text-[#50cd70]">$ </span>
                </span>
              ) : 
								<span>
									<span className="text-[#50cd70]">&gt;&nbsp;</span>
								</span>}
              {line ? line : <span className="animate-pulse text-white/75">▊</span>}
            </div>
          ))}
          {currentLine < lines.length && (
            <span className="animate-pulse text-white/75">▊</span>
          )}
        </div>
      </div>
    </div>
  )
}
