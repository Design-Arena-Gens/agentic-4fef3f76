"use client";

import { motion } from 'framer-motion';
import { Clock, CheckCircle2, Circle } from 'lucide-react';

export default function Timeline() {
  const events = [
    {
      time: 'T-00:45:00',
      title: 'Final Launch Preparations',
      description: 'All systems verified and ready for launch',
      status: 'completed',
    },
    {
      time: 'T-00:10:00',
      title: 'Launch Sequence Initiated',
      description: 'Final countdown commenced',
      status: 'completed',
    },
    {
      time: 'T+00:00:00',
      title: 'Liftoff',
      description: 'Rocket successfully launched from launch pad',
      status: 'completed',
    },
    {
      time: 'T+00:02:15',
      title: 'Max-Q',
      description: 'Maximum dynamic pressure achieved',
      status: 'completed',
    },
    {
      time: 'T+00:08:42',
      title: 'Stage Separation',
      description: 'First stage separation completed',
      status: 'active',
    },
    {
      time: 'T+00:12:00',
      title: 'Orbit Insertion',
      description: 'Entering Low Earth Orbit',
      status: 'upcoming',
    },
    {
      time: 'T+00:15:30',
      title: 'Signal Acquisition',
      description: 'Establishing communication with satellite',
      status: 'upcoming',
    },
    {
      time: 'T+00:20:00',
      title: 'Solar Panel Deployment',
      description: 'Deploying solar arrays',
      status: 'upcoming',
    },
    {
      time: 'T+00:45:00',
      title: 'Initial System Check',
      description: 'Verifying all satellite systems',
      status: 'upcoming',
    },
  ];

  return (
    <div className="bg-glass rounded-xl p-6 border-glow-cyan">
      <h2 className="text-2xl font-bold mb-6 text-cyan-electric flex items-center gap-2">
        <Clock className="w-6 h-6" />
        Mission Timeline
      </h2>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-400 via-cyan-electric to-cyan-electric/30" />

        {/* Events */}
        <div className="space-y-6">
          {events.map((event, index) => {
            const isCompleted = event.status === 'completed';
            const isActive = event.status === 'active';
            const isUpcoming = event.status === 'upcoming';

            return (
              <motion.div
                key={event.time}
                className="relative pl-16"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {/* Timeline node */}
                <div className="absolute left-3.5 top-0">
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                  ) : isActive ? (
                    <motion.div
                      className="w-6 h-6 rounded-full bg-cyan-electric flex items-center justify-center"
                      animate={{
                        boxShadow: [
                          '0 0 10px rgba(0, 217, 255, 0.5)',
                          '0 0 20px rgba(0, 217, 255, 1)',
                          '0 0 10px rgba(0, 217, 255, 0.5)',
                        ],
                      }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <div className="w-3 h-3 bg-navy-dark rounded-full" />
                    </motion.div>
                  ) : (
                    <Circle className="w-6 h-6 text-cyan-electric/30" />
                  )}
                </div>

                {/* Event content */}
                <div
                  className={`p-4 rounded-lg border ${
                    isCompleted
                      ? 'bg-green-500/10 border-green-500/30'
                      : isActive
                      ? 'bg-cyan-electric/10 border-cyan-electric'
                      : 'bg-navy-light/30 border-cyan-electric/20'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <h3
                      className={`font-semibold ${
                        isCompleted
                          ? 'text-green-400'
                          : isActive
                          ? 'text-cyan-electric'
                          : 'text-cyan-electric/50'
                      }`}
                    >
                      {event.title}
                    </h3>
                    <span
                      className={`text-xs font-mono px-2 py-1 rounded ${
                        isCompleted
                          ? 'bg-green-500/20 text-green-400'
                          : isActive
                          ? 'bg-cyan-electric/20 text-cyan-electric'
                          : 'bg-cyan-electric/10 text-cyan-electric/50'
                      }`}
                    >
                      {event.time}
                    </span>
                  </div>
                  <p
                    className={`text-sm ${
                      isCompleted
                        ? 'text-green-400/70'
                        : isActive
                        ? 'text-cyan-electric/70'
                        : 'text-cyan-electric/40'
                    }`}
                  >
                    {event.description}
                  </p>

                  {/* Active progress bar */}
                  {isActive && (
                    <motion.div
                      className="mt-3 h-1 bg-cyan-electric/20 rounded-full overflow-hidden"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                    >
                      <motion.div
                        className="h-full bg-cyan-electric rounded-full"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 8, ease: 'linear', repeat: Infinity }}
                      />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
