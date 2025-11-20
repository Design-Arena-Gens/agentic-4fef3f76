"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Logo from '@/components/Logo';
import MissionStatus from '@/components/MissionStatus';
import TelemetryData from '@/components/TelemetryData';
import OrbitVisualization from '@/components/OrbitVisualization';
import SystemHealth from '@/components/SystemHealth';
import Timeline from '@/components/Timeline';
import PromotionalBanner from '@/components/PromotionalBanner';

export default function Home() {
  const [missionTime, setMissionTime] = useState(0);
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setMissionTime((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `T+${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 bg-gradient-to-b from-navy-dark via-navy to-navy-dark">
        <div className="absolute inset-0 opacity-20">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Promotional Banner */}
        {showBanner && (
          <PromotionalBanner onClose={() => setShowBanner(false)} />
        )}

        {/* Header */}
        <header className="border-b border-cyan-electric/20 bg-navy-dark/80 backdrop-blur-md sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Logo />
              <div className="flex items-center space-x-8">
                <div className="text-right">
                  <div className="text-xs text-cyan-electric uppercase tracking-wider">Mission Elapsed Time</div>
                  <div className="text-2xl font-bold glow-cyan font-mono">{formatTime(missionTime)}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm text-green-400">LIVE</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard */}
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-bold text-center mb-2 glow-cyan">
            Live Mission Status
          </h1>
          <p className="text-center text-cyan-electric/70 mb-8 text-lg">
            Real-time tracking of ASTRO-LINK MicroSat deployment
          </p>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              <MissionStatus />
              <OrbitVisualization />
              <Timeline />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <TelemetryData missionTime={missionTime} />
              <SystemHealth />
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-cyan-electric/20 bg-navy-dark/80 backdrop-blur-md mt-16">
          <div className="container mx-auto px-4 py-6 text-center text-sm text-cyan-electric/50">
            <p>© 2025 ASTRO-LINK Mission Control | Connecting Tomorrow, Today</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
