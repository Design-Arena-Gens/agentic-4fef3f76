"use client";

import { motion } from 'framer-motion';

export default function Logo() {
  return (
    <motion.div
      className="flex items-center space-x-3"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Logo Icon */}
      <div className="relative w-12 h-12">
        {/* Orbit rings */}
        <motion.svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 48 48"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="url(#gradient1)"
            strokeWidth="1"
            opacity="0.6"
          />
          <circle
            cx="24"
            cy="24"
            r="15"
            fill="none"
            stroke="url(#gradient2)"
            strokeWidth="1"
            opacity="0.4"
          />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00D9FF" />
              <stop offset="100%" stopColor="#FF6B35" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF6B35" />
              <stop offset="100%" stopColor="#00D9FF" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Center satellite */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-4 h-4 bg-gradient-to-br from-cyan-electric to-orange-bright rounded-sm"
            animate={{
              boxShadow: [
                '0 0 10px rgba(0, 217, 255, 0.5)',
                '0 0 20px rgba(255, 107, 53, 0.8)',
                '0 0 10px rgba(0, 217, 255, 0.5)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>

        {/* Signal waves */}
        <motion.svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 48 48"
        >
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M ${32 + i * 4} 20 Q ${36 + i * 4} 24 ${32 + i * 4} 28`}
              fill="none"
              stroke="#00D9FF"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ opacity: 0, pathLength: 0 }}
              animate={{ opacity: [0, 1, 0], pathLength: [0, 1, 1] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            />
          ))}
        </motion.svg>
      </div>

      {/* Logo Text */}
      <div>
        <h1 className="text-2xl font-bold tracking-wider">
          <span className="text-cyan-electric glow-cyan">ASTRO</span>
          <span className="text-orange-bright glow-orange">-LINK</span>
        </h1>
        <p className="text-xs text-cyan-electric/60 tracking-widest uppercase">Mission Control</p>
      </div>
    </motion.div>
  );
}
