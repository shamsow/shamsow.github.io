'use client'

import { AnimatePresence, motion } from 'framer-motion'
import React, { useEffect, useState } from 'react'

const variants = {
  enter: {
    y: 20,
    opacity: 0,
    scale: 0.95
  },
  center: {
    y: 0,
    opacity: 1,
    scale: 1
  },
  exit: {
    y: -20,
    opacity: 0,
    scale: 0.95
  }
}

export default function SlotMachineText({ interval = 3000, words = [] }) {
  const [[index], setIndex] = useState([0, 0])

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(([prev]) => {
        const next = (prev + 1) % words.length
        return [next, prev < next ? 1 : -1]
      })
    }, interval)
    return () => clearInterval(timer)
  }, [interval, words.length])

  return (
    <span className="inline-grid">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            type: 'spring',
            stiffness: 600,
            damping: 50,
            mass: 2.5,
            duration: 0.2
          }}
          className="col-start-1 row-start-1 whitespace-nowrap"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
