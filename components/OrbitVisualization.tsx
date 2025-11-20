"use client";

import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function OrbitVisualization() {
  const [satellitePosition, setSatellitePosition] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSatellitePosition((prev) => (prev + 1) % 360);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-glass rounded-xl p-6 border-glow-cyan">
      <h2 className="text-2xl font-bold mb-6 text-cyan-electric flex items-center gap-2">
        <Globe className="w-6 h-6" />
        Orbital Position
      </h2>

      <div className="relative w-full aspect-square max-w-md mx-auto">
        {/* Earth */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-600 via-blue-800 to-blue-900 border-2 border-cyan-electric/30 relative overflow-hidden"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
          >
            {/* Continents simulation */}
            <div className="absolute inset-0">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute bg-green-800/40 rounded-full"
                  style={{
                    width: `${Math.random() * 40 + 20}px`,
                    height: `${Math.random() * 30 + 15}px`,
                    left: `${Math.random() * 80}%`,
                    top: `${Math.random() * 80}%`,
                  }}
                />
              ))}
            </div>

            {/* Cloud layer */}
            <motion.div
              className="absolute inset-0 bg-white/10"
              animate={{
                opacity: [0.1, 0.2, 0.1],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            {/* Atmosphere glow */}
            <div className="absolute inset-0 rounded-full shadow-[inset_0_0_30px_rgba(0,217,255,0.3)]" />
          </motion.div>
        </div>

        {/* Orbit path */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400">
          {/* Main orbit */}
          <ellipse
            cx="200"
            cy="200"
            rx="180"
            ry="180"
            fill="none"
            stroke="rgba(0, 217, 255, 0.3)"
            strokeWidth="2"
            strokeDasharray="10, 5"
          />

          {/* Secondary orbit paths */}
          <ellipse
            cx="200"
            cy="200"
            rx="150"
            ry="150"
            fill="none"
            stroke="rgba(0, 217, 255, 0.1)"
            strokeWidth="1"
            strokeDasharray="5, 5"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="210"
            ry="210"
            fill="none"
            stroke="rgba(0, 217, 255, 0.1)"
            strokeWidth="1"
            strokeDasharray="5, 5"
          />
        </svg>

        {/* Satellite */}
        <motion.div
          className="absolute"
          style={{
            left: '50%',
            top: '50%',
          }}
          animate={{
            x: Math.cos((satellitePosition * Math.PI) / 180) * 180 - 12,
            y: Math.sin((satellitePosition * Math.PI) / 180) * 180 - 12,
          }}
          transition={{ duration: 0, ease: 'linear' }}
        >
          <motion.div
            className="w-6 h-6 bg-gradient-to-br from-cyan-electric to-orange-bright rounded-sm relative"
            animate={{
              boxShadow: [
                '0 0 10px rgba(0, 217, 255, 0.8), 0 0 20px rgba(255, 107, 53, 0.5)',
                '0 0 20px rgba(255, 107, 53, 0.8), 0 0 30px rgba(0, 217, 255, 0.5)',
                '0 0 10px rgba(0, 217, 255, 0.8), 0 0 20px rgba(255, 107, 53, 0.5)',
              ],
              rotate: [0, 360],
            }}
            transition={{
              boxShadow: { duration: 2, repeat: Infinity },
              rotate: { duration: 4, repeat: Infinity, ease: 'linear' },
            }}
          >
            {/* Solar panels */}
            <div className="absolute -left-4 top-1/2 w-3 h-1 bg-cyan-electric/60 transform -translate-y-1/2" />
            <div className="absolute -right-4 top-1/2 w-3 h-1 bg-cyan-electric/60 transform -translate-y-1/2" />
          </motion.div>

          {/* Satellite trail */}
          <motion.div
            className="absolute left-1/2 top-1/2 w-1 h-1 bg-cyan-electric rounded-full"
            style={{
              x: '-50%',
              y: '-50%',
            }}
            animate={{
              opacity: [1, 0],
              scale: [1, 2],
            }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </motion.div>

        {/* Connection lines from satellite to ground */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 400">
          {[0, 120, 240].map((angle) => {
            const satX = 200 + Math.cos(((satellitePosition + angle) * Math.PI) / 180) * 180;
            const satY = 200 + Math.sin(((satellitePosition + angle) * Math.PI) / 180) * 180;
            const groundAngle = ((satellitePosition + angle) * Math.PI) / 180;
            const groundX = 200 + Math.cos(groundAngle) * 70;
            const groundY = 200 + Math.sin(groundAngle) * 70;

            return (
              <motion.line
                key={angle}
                x1={satX}
                y1={satY}
                x2={groundX}
                y2={groundY}
                stroke="rgba(0, 217, 255, 0.2)"
                strokeWidth="1"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0.2, 0.5, 0.2] }}
                transition={{
                  pathLength: { duration: 2 },
                  opacity: { duration: 2, repeat: Infinity },
                }}
              />
            );
          })}
        </svg>

        {/* Ground stations */}
        {[45, 135, 225, 315].map((angle) => (
          <motion.div
            key={angle}
            className="absolute w-2 h-2 bg-orange-bright rounded-full"
            style={{
              left: '50%',
              top: '50%',
              x: Math.cos((angle * Math.PI) / 180) * 70 - 4,
              y: Math.sin((angle * Math.PI) / 180) * 70 - 4,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: (angle / 360) * 2 }}
          />
        ))}
      </div>

      {/* Orbital parameters */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-navy-light/50 rounded-lg p-3 border border-cyan-electric/20 text-center">
          <div className="text-xs text-cyan-electric/70 mb-1">Inclination</div>
          <div className="text-lg font-bold text-cyan-electric font-mono">51.6°</div>
        </div>
        <div className="bg-navy-light/50 rounded-lg p-3 border border-cyan-electric/20 text-center">
          <div className="text-xs text-cyan-electric/70 mb-1">Period</div>
          <div className="text-lg font-bold text-orange-bright font-mono">92.5m</div>
        </div>
        <div className="bg-navy-light/50 rounded-lg p-3 border border-cyan-electric/20 text-center">
          <div className="text-xs text-cyan-electric/70 mb-1">Coverage</div>
          <div className="text-lg font-bold text-cyan-electric font-mono">87%</div>
        </div>
      </div>
    </div>
  );
}
