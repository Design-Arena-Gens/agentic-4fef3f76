"use client";

import { motion } from 'framer-motion';
import { X, Rocket } from 'lucide-react';

interface PromotionalBannerProps {
  onClose: () => void;
}

export default function PromotionalBanner({ onClose }: PromotionalBannerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -100 }}
      className="relative w-full overflow-hidden"
    >
      {/* Background with gradient and stars */}
      <div className="relative bg-gradient-to-br from-navy via-navy-light to-navy-dark border-b-2 border-cyan-electric/30">
        <div className="absolute inset-0 opacity-30">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
              }}
              transition={{
                duration: Math.random() * 2 + 1,
                repeat: Infinity,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-12">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-cyan-electric/50 hover:text-cyan-electric transition-colors"
          >
            <X size={24} />
          </button>

          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* Left side - Rocket illustration */}
            <motion.div
              className="relative w-64 h-64 lg:w-80 lg:h-80"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              {/* Cloud layer */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/20 to-transparent blur-xl"
                animate={{
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />

              {/* Rocket */}
              <motion.div
                className="absolute left-1/2 bottom-12"
                style={{ x: '-50%' }}
                animate={{
                  y: [-20, 0, -20],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Rocket className="w-24 h-24 text-cyan-electric glow-cyan" strokeWidth={1.5} />

                {/* Exhaust trail */}
                <motion.div
                  className="absolute left-1/2 top-full w-1 bg-gradient-to-b from-orange-bright via-orange-bright/50 to-transparent"
                  style={{ x: '-50%' }}
                  animate={{
                    height: [60, 100, 60],
                    opacity: [0.8, 1, 0.8],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                />
              </motion.div>

              {/* Orbit paths */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 320 320">
                <motion.ellipse
                  cx="160"
                  cy="160"
                  rx="140"
                  ry="80"
                  className="orbit-path"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: '160px 160px' }}
                />
                <motion.ellipse
                  cx="160"
                  cy="160"
                  rx="120"
                  ry="60"
                  className="orbit-path"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                  style={{ transformOrigin: '160px 160px' }}
                />
              </svg>

              {/* Stars in space */}
              <div className="absolute top-0 left-0 right-0 h-40">
                {[...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1.5 h-1.5 bg-cyan-electric rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.4, 1, 0.4],
                    }}
                    transition={{
                      duration: Math.random() * 2 + 1,
                      repeat: Infinity,
                    }}
                  />
                ))}
              </div>
            </motion.div>

            {/* Right side - Text content */}
            <motion.div
              className="flex-1 text-center lg:text-left max-w-2xl"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <motion.h2
                className="text-5xl lg:text-6xl font-bold mb-4"
                animate={{
                  textShadow: [
                    '0 0 20px rgba(0, 217, 255, 0.5)',
                    '0 0 40px rgba(0, 217, 255, 0.8)',
                    '0 0 20px rgba(0, 217, 255, 0.5)',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <span className="text-cyan-electric">ASTRO-LINK</span>
              </motion.h2>

              <motion.p
                className="text-3xl lg:text-4xl font-semibold mb-6 text-orange-bright glow-orange"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                Connecting Tomorrow, Today.
              </motion.p>

              <motion.p
                className="text-lg lg:text-xl text-cyan-electric/80 mb-8 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
              >
                Witness the future of global communications as our microsatellite constellation
                launches into orbit, bringing high-speed connectivity to every corner of Earth.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <div className="bg-glass px-6 py-3 rounded-lg border-glow-cyan">
                  <div className="text-sm text-cyan-electric/70 uppercase tracking-wider">Launch Status</div>
                  <div className="text-xl font-bold text-green-400">Active</div>
                </div>
                <div className="bg-glass px-6 py-3 rounded-lg border-glow-cyan">
                  <div className="text-sm text-cyan-electric/70 uppercase tracking-wider">Satellites</div>
                  <div className="text-xl font-bold text-cyan-electric">12 Units</div>
                </div>
                <div className="bg-glass px-6 py-3 rounded-lg border-glow-cyan">
                  <div className="text-sm text-cyan-electric/70 uppercase tracking-wider">Coverage</div>
                  <div className="text-xl font-bold text-orange-bright">Global</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
