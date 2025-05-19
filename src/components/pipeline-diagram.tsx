'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface PipelineStep {
  name: string;
}

interface PipelineDiagramProps {
  steps: PipelineStep[];
  className?: string;
}

export const PipelineDiagram = ({ steps, className = '' }: PipelineDiagramProps) => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <div className={`flex items-center justify-center gap-4 p-8 ${className}`}>
      {steps.map((step, index) => (
        <div key={step.name} className="flex items-center">
          <motion.div
            className="relative"
            animate={{
              y: [0, -5, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <motion.div
              className={`
                w-24 h-16 rounded-lg bg-white shadow-lg 
                flex items-center justify-center
                border-2 transition-all duration-300
                ${hoveredStep === index ? 'border-blue-500 shadow-blue-200' : 'border-gray-200'}
              `}
              onHoverStart={() => setHoveredStep(index)}
              onHoverEnd={() => setHoveredStep(null)}
              whileHover={{ scale: 1.05 }}
            >
              <h3 className="font-semibold text-gray-800 text-lg">{step.name}</h3>
            </motion.div>
          </motion.div>
          
          {index < steps.length - 1 && (
            <div className="flex items-center mx-2">
              <div className="w-8 h-0.5 bg-gray-300" />
              <div className="w-0 h-0 border-t-4 border-t-transparent border-b-4 border-b-transparent border-l-4 border-l-gray-300" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}; 