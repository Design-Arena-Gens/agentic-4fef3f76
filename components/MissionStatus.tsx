"use client";

import { motion } from 'framer-motion';
import { Rocket, Satellite, CheckCircle2, Radio } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function MissionStatus() {
  const [currentPhase, setCurrentPhase] = useState(2);

  const phases = [
    { name: 'Pre-Launch', icon: Rocket, status: 'completed', time: 'T-00:45:00' },
    { name: 'Launch', icon: Rocket, status: 'completed', time: 'T+00:00:00' },
    { name: 'Stage Separation', icon: Satellite, status: 'active', time: 'T+00:08:42' },
    { name: 'Orbit Insertion', icon: Satellite, status: 'pending', time: 'T+00:12:00' },
    { name: 'Signal Acquisition', icon: Radio, status: 'pending', time: 'T+00:15:30' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPhase((prev) => (prev < phases.length - 1 ? prev + 1 : prev));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-glass rounded-xl p-6 border-glow-cyan">
      <h2 className="text-2xl font-bold mb-6 text-cyan-electric flex items-center gap-2">
        <Rocket className="w-6 h-6" />
        Mission Status
      </h2>

      <div className="space-y-4">
        {phases.map((phase, index) => {
          const Icon = phase.icon;
          const isActive = index === currentPhase;
          const isCompleted = index < currentPhase;
          const isPending = index > currentPhase;

          return (
            <motion.div
              key={phase.name}
              className={`relative flex items-center gap-4 p-4 rounded-lg transition-all ${
                isActive
                  ? 'bg-cyan-electric/10 border border-cyan-electric'
                  : isCompleted
                  ? 'bg-green-500/10 border border-green-500/30'
                  : 'bg-navy-light/50 border border-cyan-electric/20'
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {/* Status indicator */}
              <div className="relative">
                {isCompleted ? (
                  <CheckCircle2 className="w-8 h-8 text-green-400" />
                ) : isActive ? (
                  <motion.div
                    className="w-8 h-8 rounded-full bg-cyan-electric flex items-center justify-center"
                    animate={{
                      boxShadow: [
                        '0 0 10px rgba(0, 217, 255, 0.5)',
                        '0 0 20px rgba(0, 217, 255, 0.8)',
                        '0 0 10px rgba(0, 217, 255, 0.5)',
                      ],
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Icon className="w-5 h-5 text-navy-dark" />
                  </motion.div>
                ) : (
                  <div className="w-8 h-8 rounded-full border-2 border-cyan-electric/30 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-cyan-electric/30" />
                  </div>
                )}
              </div>

              {/* Phase info */}
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3
                    className={`font-semibold ${
                      isActive
                        ? 'text-cyan-electric text-lg'
                        : isCompleted
                        ? 'text-green-400'
                        : 'text-cyan-electric/50'
                    }`}
                  >
                    {phase.name}
                  </h3>
                  <span
                    className={`text-sm font-mono ${
                      isActive
                        ? 'text-cyan-electric'
                        : isCompleted
                        ? 'text-green-400'
                        : 'text-cyan-electric/50'
                    }`}
                  >
                    {phase.time}
                  </span>
                </div>
                {isActive && (
                  <motion.div
                    className="mt-2 h-1 bg-cyan-electric/20 rounded-full overflow-hidden"
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                  >
                    <motion.div
                      className="h-full bg-cyan-electric rounded-full"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 8, ease: 'linear' }}
                    />
                  </motion.div>
                )}
              </div>

              {/* Active pulse */}
              {isActive && (
                <motion.div
                  className="absolute -left-1 top-1/2 w-2 h-2 bg-cyan-electric rounded-full"
                  style={{ y: '-50%' }}
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1],
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Overall status */}
      <motion.div
        className="mt-6 p-4 bg-navy-light/50 rounded-lg border border-cyan-electric/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-cyan-electric/70">Overall Mission Progress</span>
          <span className="text-lg font-bold text-cyan-electric">
            {Math.round(((currentPhase + 1) / phases.length) * 100)}%
          </span>
        </div>
        <div className="mt-2 h-2 bg-cyan-electric/20 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-electric to-orange-bright rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentPhase + 1) / phases.length) * 100}%` }}
            transition={{ duration: 1 }}
          />
        </div>
      </motion.div>
    </div>
  );
}
