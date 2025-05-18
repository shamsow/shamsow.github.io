'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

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
  },
};

export default function SlotMachineText({ interval = 3000, words = [] }) {
  const [[index, direction], setIndex] = useState([0, 0]);

  // advance index every `interval` ms
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(([prev]) => {
        const next = (prev + 1) % words.length;
        return [next, prev < next ? 1 : -1];
      });
    }, interval);
    return () => clearInterval(timer);
  }, [interval, words.length]);

  return (
    <span className="">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            type: "spring",
            stiffness: 600,
            damping: 50,
            mass: 2.5,
            duration: 0.2
          }}
          style={{
            position: 'absolute',
            textAlign: 'center',
          }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
