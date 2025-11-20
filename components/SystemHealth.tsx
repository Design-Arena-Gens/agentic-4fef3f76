"use client";

import { motion } from 'framer-motion';
import { ShieldCheck, AlertTriangle } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function SystemHealth() {
  const [systems, setSystems] = useState([
    { name: 'Power System', status: 'nominal', health: 98 },
    { name: 'Communications', status: 'nominal', health: 95 },
    { name: 'Thermal Control', status: 'nominal', health: 97 },
    { name: 'Attitude Control', status: 'nominal', health: 94 },
    { name: 'Propulsion', status: 'nominal', health: 96 },
    { name: 'Payload', status: 'nominal', health: 99 },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystems((prevSystems) =>
        prevSystems.map((system) => ({
          ...system,
          health: Math.min(100, Math.max(90, system.health + (Math.random() - 0.5) * 2)),
        }))
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const overallHealth = Math.round(
    systems.reduce((acc, sys) => acc + sys.health, 0) / systems.length
  );

  return (
    <div className="bg-glass rounded-xl p-6 border-glow-cyan">
      <h2 className="text-2xl font-bold mb-6 text-cyan-electric flex items-center gap-2">
        <ShieldCheck className="w-6 h-6" />
        System Health
      </h2>

      {/* Overall health indicator */}
      <motion.div
        className="mb-6 p-4 bg-gradient-to-br from-green-500/20 to-cyan-electric/20 rounded-lg border border-green-400/30"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-cyan-electric/70">Overall Status</span>
          <motion.span
            className="text-3xl font-bold text-green-400"
            key={overallHealth}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {overallHealth}%
          </motion.span>
        </div>
        <div className="h-3 bg-navy-light/50 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-green-400 to-cyan-electric rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${overallHealth}%` }}
            transition={{ duration: 1 }}
          />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-green-400" />
          <span className="text-xs text-green-400 font-semibold uppercase tracking-wider">
            All Systems Nominal
          </span>
        </div>
      </motion.div>

      {/* Individual systems */}
      <div className="space-y-3">
        {systems.map((system, index) => {
          const isWarning = system.health < 95;
          return (
            <motion.div
              key={system.name}
              className={`p-3 rounded-lg border ${
                isWarning
                  ? 'bg-yellow-500/10 border-yellow-500/30'
                  : 'bg-navy-light/50 border-cyan-electric/20'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {isWarning ? (
                    <AlertTriangle className="w-4 h-4 text-yellow-400" />
                  ) : (
                    <div className="w-2 h-2 bg-green-400 rounded-full" />
                  )}
                  <span className="text-sm text-cyan-electric/90">{system.name}</span>
                </div>
                <motion.span
                  className={`text-sm font-bold font-mono ${
                    isWarning ? 'text-yellow-400' : 'text-green-400'
                  }`}
                  key={system.health}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {system.health.toFixed(1)}%
                </motion.span>
              </div>
              <div className="h-1.5 bg-navy-light rounded-full overflow-hidden">
                <motion.div
                  className={`h-full rounded-full ${
                    isWarning ? 'bg-yellow-400' : 'bg-green-400'
                  }`}
                  initial={{ width: '0%' }}
                  animate={{ width: `${system.health}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Diagnostics running */}
      <motion.div
        className="mt-4 p-3 bg-navy-light/50 rounded-lg border border-cyan-electric/20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <div className="flex items-center gap-2">
          <motion.div
            className="w-2 h-2 bg-cyan-electric rounded-full"
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.3, 1],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs text-cyan-electric/70">
            Continuous diagnostics running...
          </span>
        </div>
      </motion.div>
    </div>
  );
}
